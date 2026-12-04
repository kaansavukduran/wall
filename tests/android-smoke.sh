#!/usr/bin/env bash
set -euo pipefail
package=com.fragariainteractive.wall
screen_file=$(mktemp)
trap 'rm -f "$screen_file"' EXIT

read_screen() {
  adb shell uiautomator dump /sdcard/wall-window.xml >/dev/null 2>&1 &&
    adb shell cat /sdcard/wall-window.xml > "$screen_file"
}

read_webview_state() {
  local pid port
  pid=$(adb shell pidof -s "$package" | tr -d '\r') || return 1
  if [[ ! "$pid" =~ ^[0-9]+$ ]]; then return 1; fi
  port=$(adb forward tcp:0 "localabstract:webview_devtools_remote_$pid") || return 1
  if [[ ! "$port" =~ ^[0-9]+$ ]]; then return 1; fi
  node --experimental-websocket --input-type=module - "$port" <<'JS' || true
const endpoint = 'http://127.0.0.1:' + process.argv[2];
const tabs = await fetch(endpoint + '/json/list', {signal:AbortSignal.timeout(5000)}).then(r=>r.json());
const tab = tabs.find(item => item.url.startsWith('https://appassets.androidplatform.net/assets/'));
if (!tab) process.exit(0);
const connection = new WebSocket(tab.webSocketDebuggerUrl);
const timer = setTimeout(() => connection.close(),5000);
connection.addEventListener('open', () => connection.send(JSON.stringify({
  id:1, method:'Runtime.evaluate', params:{returnByValue:true,expression:`(() => {
    const next = document.getElementById('next');
    const {left,right,top,bottom,width,height} = next.getBoundingClientRect();
    return {chapter:document.getElementById('chapter').dataset.chapter ?? document.getElementById('chapter').textContent,
      next:{label:next.textContent,hidden:next.hidden,display:getComputedStyle(next).display,left,right,top,bottom,width,height},
      focus:document.activeElement?.id, screen:{scrollY,innerHeight,innerWidth}};
  })()`},
})));
connection.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (message.id !== 1) return;
  if (message.result?.result?.value) console.log(JSON.stringify(message.result.result.value));
  clearTimeout(timer);
  connection.close();
});
JS
  adb forward --remove "tcp:$port" || true
}

wait_for_screen() {
  local labels="$1"
  for attempt in {1..12}; do
    if read_screen && grep -Eq "$labels" "$screen_file"; then return 0; fi
    sleep 2
  done
  adb logcat -b crash -d
  echo "The installed game did not show: $labels" >&2
  return 1
}

tap_label() {
  local label="$1" after="${2:-}" point action x y end
  for attempt in {1..8}; do
    if ! read_screen; then continue; fi
    if [[ -n "$after" ]] && grep -Eq "$after" "$screen_file"; then return 0; fi
    point=$(python3 - "$screen_file" "$label" <<'PY'
import re
import sys
from xml.etree import ElementTree

screen, pattern = sys.argv[1:]
nodes = list(ElementTree.parse(screen).iter("node"))

def bounds(node):
    return tuple(map(int, re.findall(r"-?[0-9]+", node.get("bounds", ""))))

webview = next(node for node in nodes if node.get("class") == "android.webkit.WebView")
left, top, right, bottom = bounds(webview)
center = (left + right) // 2
upper = top + (bottom - top) // 6
lower = bottom - (bottom - top) // 6
scroll_up = False
for node in nodes:
    if not any(re.fullmatch(pattern, node.get(key, "")) for key in ("text", "content-desc")):
        continue
    x1, y1, x2, y2 = bounds(node)
    if x2 <= x1 or y2 <= y1:
        continue
    visible_left, visible_top = max(left, x1), max(top, y1)
    visible_right, visible_bottom = min(right, x2), min(bottom, y2)
    if visible_right > visible_left and visible_bottom > visible_top:
        print("tap", (visible_left + visible_right) // 2, (visible_top + visible_bottom) // 2, 0)
        break
    scroll_up = y2 <= top
else:
    start, end = (upper, lower) if scroll_up else (lower, upper)
    print("swipe", center, start, end)
PY
    )
    read -r action x y end <<< "$point"
    if [[ "$action" == tap ]]; then
      echo "Tap $label at $x,$y"
      adb shell input tap "$x" "$y"
      if [[ -z "$after" ]]; then return 0; fi
    else
      echo "Scroll to $label from $x,$y to $x,$end"
      adb shell input swipe "$x" "$y" "$x" "$end" 400
    fi
  done
  if read_screen; then
    if [[ -n "$after" ]] && grep -Eq "$after" "$screen_file"; then return 0; fi
    python3 - "$screen_file" <<'PYDIAG'
import sys
from xml.etree import ElementTree
root = ElementTree.parse(sys.argv[1]).getroot()
print("Rotation:", root.get("rotation"))
print("Visible labels:", [node.get("text") for node in root.iter("node") if node.get("text")])
PYDIAG
  fi
  local state
  state=$(read_webview_state) || true
  if [[ -n "$state" ]]; then echo "WALL WebView state: $state"; fi
  echo "Tap could not reach the expected state: $label -> $after" >&2
  return 1
}

tap_landscape_continue() {
  local label="$1" after="$2" state point x y
  if state=$(read_webview_state) && [[ -n "$state" ]] && read_screen; then
    point=$(python3 - "$screen_file" "$state" "$label" <<'PY'
import json
import re
import sys
from xml.etree import ElementTree

filename, payload, label = sys.argv[1:]
state = json.loads(payload)
button = state["next"]
width, height = state["screen"]["innerWidth"], state["screen"]["innerHeight"]
if not (state["chapter"] == "1" and re.fullmatch(label, button["label"]) and not button["hidden"]
        and 0 <= button["left"] < button["right"] <= width
        and 0 <= button["top"] < button["bottom"] <= height):
    sys.exit("Continue does not fit in the landscape viewport: " + payload)
webview = next(node for node in ElementTree.parse(filename).iter("node")
               if node.get("class") == "android.webkit.WebView")
left, top, right, bottom = map(int, re.findall(r"[0-9]+", webview.get("bounds", "")))
print(round(left + (button["left"] + button["right"]) / 2 * (right - left) / width),
      round(top + (button["top"] + button["bottom"]) / 2 * (bottom - top) / height))
PY
    )
    read -r x y <<< "$point"
    echo "Tap Continue inside the landscape WebView at $x,$y"
    adb shell input tap "$x" "$y"
    wait_for_screen "$after"
    return
  fi
  tap_label "$label" "$after"
}

adb install WALL-*.apk
adb shell am start -W -n "$package/.WallActivity"
adb shell pidof "$package"
plaza='A trail of stone|Bir taşın izi|בעקבות האבן|Daşın izi'
new_game='New game|Yeni oyun|משחק חדש'
wait_for_screen "$plaza|$new_game"
tap_label "$new_game" "$plaza"
if [[ -n "${WALL_TAG:-}" ]]; then
  version=$(adb shell dumpsys package "$package" | awk '!found && /versionName=/{sub(/.*versionName=/, ""); print; found=1}')
  [[ "$version" == "${WALL_TAG#v}" ]]
fi
echo 'Play the plaza in portrait'
tap_label 'Western retaining wall|Batı istinat duvarı|הקיר התומך המערבי|Qərb istinad divarı' 'Correct. The Kotel|Doğru. Kotel|נכון. הכותל|Doğrudur. Kotel'
tap_label 'Continue|Devam et|המשך|Davam et' 'At the seder table|Seder sofrası|ליד שולחן הסדר|Seder süfrəsində'
wait_for_screen 'At the seder table|Seder sofrası|ליד שולחן הסדר|Seder süfrəsində'

adb shell cmd window user-rotation lock 1
wait_for_screen 'rotation="1"'
wait_for_screen 'At the seder table|Seder sofrası|ליד שולחן הסדר|Seder süfrəsində'
python3 - "$screen_file" <<'PYLANDSCAPE'
import re
import sys
from xml.etree import ElementTree

webviews = [node for node in ElementTree.parse(sys.argv[1]).iter("node")
            if node.get("class") == "android.webkit.WebView"]
for node in webviews:
    x1, y1, x2, y2 = map(int, re.findall(r"[0-9]+", node.get("bounds", "")))
    if x2 - x1 > y2 - y1 > 0:
        break
else:
    sys.exit("WALL WebView did not expose a landscape viewport")
PYLANDSCAPE
adb shell input gamepad keyevent KEYCODE_BUTTON_Y
wait_for_screen 'Unlocked chapters|Açık bölümler|פרקים פתוחים|Açıq bölmələr'
adb shell input gamepad keyevent KEYCODE_BUTTON_B
wait_for_screen 'At the seder table|Seder sofrası|ליד שולחן הסדר|Seder süfrəsində'
echo 'Play chapter 1 in landscape'
tap_label 'An early record of the name Israel in Canaan|Kenan’da İsrail adının erken bir kaydı|אזכור קדום של השם ישראל בכנען|Kənanda İsrail adının erkən qeydi' 'The inscription records a name|Yazıt bir topluluk|הכתובת מתעדת שם|Kitabə bir adı'
tap_landscape_continue 'Continue|Devam et|המשך|Davam et' 'Solomon’s description|Süleyman’ın tasviri|תיאור מקדש שלמה|Süleyman məbədinin təsviri'
wait_for_screen 'Solomon’s description|Süleyman’ın tasviri|תיאור מקדש שלמה|Süleyman məbədinin təsviri'
adb shell cmd window user-rotation lock 0
wait_for_screen 'rotation="0"'

adb shell am force-stop "$package"
adb shell am start -W -n "$package/.WallActivity"
resume='Continue|Devam et|המשך|Davam et'
chapter_two='An exact plan recovered in excavation|Kazıda bulunan birebir plan|תוכנית מדויקת שנתגלתה בחפירה|Qazıntıda tapılmış dəqiq plan'
wait_for_screen "$chapter_two|$resume"
tap_label "$resume" "$chapter_two"
echo 'The Android APK completed checkpoints in both orientations, handled emulator gamepad buttons and restored chapter 2 after relaunch'
