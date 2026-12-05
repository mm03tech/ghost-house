import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { buildWorld } from "./world.js";

// サイズを指定
const width = 630;
const height = 630;

var time = 10000; //時間の速さ　大きくするほど遅く
var t = 0;

//tickを途中で止めたり再開したりするためのやつ
let stoptime;
let tickstarttime = performance.now();
let pausedtime = 0;
let isrunning = true;

// レンダラー
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#myCanvas"),
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(width, height);
renderer.shadowMap.enabled = true;

// シーン
const scene = new THREE.Scene();

// カメラ
const camera = new THREE.PerspectiveCamera(40, width / height, 1, 1000);
camera.position.set(30, -6, 55);
camera.rotation.set(0, 3, -0.5);
// camera.lookAt(new THREE.Vector3(-100, -10, 10));

const controls = new OrbitControls(camera, renderer.domElement);
controls.maxDistance = 100; //カメラの動く範囲を制御

const listener = new THREE.AudioListener();
camera.add(listener);

const sound1 = new THREE.Audio(listener);
const sound2 = new THREE.Audio(listener);

const audioLoader = new THREE.AudioLoader();
audioLoader.load("./決定.ogg", function (buffer) {
  sound1.setBuffer(buffer);
  sound1.setLoop(false);
  sound1.setVolume(0.5);
});

audioLoader.load("./タイピング.ogg", function (buffer) {
  sound2.setBuffer(buffer);
  sound2.setLoop(false);
  sound2.setVolume(0.5);
});

// マウスイベントの設定
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

//オブジェクトを選択してる時のやつ
let previousIntersected = null;
let previousColors = new Map();

const infoBox = document.getElementById("fukidashi");
// if(infoBox.textContent =='[object Promise]'){
//     infoBox.textContent == "";
// }

// クリックイベントリスナーを追加
window.addEventListener("click", onMouseClick, false);
window.addEventListener("mousemove", onMouseMove, false);

function onMouseClick(event) {
  // マウス座標を正規化
  //キャンバスの現在のサイズに対応
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  // レイキャスターにカメラとマウス位置を設定
  raycaster.setFromCamera(mouse, camera);

  // シーン内のオブジェクトと交差判定
  const intersects = raycaster.intersectObjects(scene.children, true);

  if (intersects.length > 0) {
    //クリックした時効果音鳴らすやつ
    sound1.play();
    sound1.isPlaying = false; //これを書くとサウンド再生中でも押すたびに音が鳴るっぽい
    let intersectedObject = intersects[0].object;

    while (intersectedObject.parent && !intersectedObject.parent.isScene) {
      intersectedObject = intersectedObject.parent;
    }

    //吹き出しの中のコメントを変更

    // infoBox.textContent = chat('Hello World! こんにちは');

    // console.log(intersectedObject.name);
    if (intersectedObject.name == "Jimen") {
      scene.add(obake1.scene);
      obake1.scene.rotation.y = Math.PI;
      scene.remove(obake2.scene);
      scene.remove(obake3.scene);
    } else if (intersectedObject.name == "Tree") {
      //⇩これでお化け消せた！
      scene.remove(obake1.scene);
      scene.add(obake2.scene);
      scene.remove(obake3.scene);
      //  console.log(`Camera Position: x=${camera.position.x}, y=${camera.position.y}, z=${camera.position.z}`);
      // console.log(`Camera Rotation: x=${camera.rotation.x}, y=${camera.rotation.y}, z=${camera.rotation.z}`);
    } else if (intersectedObject.name == "Book") {
      scene.add(obake3.scene);
      scene.remove(obake2.scene);
      scene.remove(obake1.scene);
    } else if (intersectedObject.name == "House") {
      if (isrunning) {
        infoBox.textContent = "SYSTEM : 時間の流れを停止しました。";
        infoBox.style.color = "#d53b00";
        pausedtime = performance.now() - tickstarttime;
        cancelAnimationFrame(stoptime);
      } else {
        infoBox.textContent = "SYSTEM : 時間の流れを再開しました。";
        tickstarttime = performance.now() - pausedtime;
        stoptime = requestAnimationFrame(tick);
      }
      isrunning = !isrunning;
    } else if (intersectedObject.name == "Ghost1") {
      //    chat('初期位置のおばけ　こんにちは！');
      randomChat([
        "ジャンプ！ジャンプ！ジャンプ！",
        "見て！ぼくにだけ影がない！",
        "時計を見てると目が回る〜・・・",
        // ☀️ Claudeが足したセリフ
        "時間が止まっても、ぼくは動けるんだ！",
        "今の回転、ちょっと正面からずれたかも・・",
      ]);
    } else if (intersectedObject.name == "Ghost2") {
      // chat('Appleのおばけ　こんにちは！');
      randomChat([
        "真っ赤なリンゴ！美味しそうでしょ",
        "おばけには万有引力ははたらかないのだ",
        "このリンゴ　いくら食べても減らないらしい・・",
        // ☀️ Claudeが足したセリフ
        "木のまわりを回るのが、ぼくの日課！",
        "あれ？　リンゴがひとつ増えた気が・・",
      ]);
    } else if (intersectedObject.name == "Ghost3") {
      //    chat('Bookのおばけ　こんにちは！');
      randomChat([
        "なんだか賢くなった気分！",
        "『地縛霊でもわかるフユウ術入門』？",
        "なるほどわからん・・",
        // ☀️ Claudeが足したセリフ
        "ランタンの灯りで読むと、すぐ眠くなる〜",
        "ページをめくる音がいちばん好き",
      ]);
    }
  }
}

function onMouseMove(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(scene.children, true);

  if (intersects.length > 0) {
    let intersectedObject = intersects[0].object;

    // 親グループを探索
    while (intersectedObject.parent && !intersectedObject.parent.isScene) {
      intersectedObject = intersectedObject.parent;
    }

    if (previousIntersected !== intersectedObject) {
      // 前回のグループの色を戻す
      if (previousIntersected) {
        resetGroupColor(previousIntersected);
      }

      // 現在のグループの色を変更
      previousIntersected = intersectedObject;
      // var hback = scene.background.h;
      // const slectcolor = 'hsl(hback, 100%, 0%)';

      changeGroupColor(intersectedObject, 0xff8a7a); // 選択したメッシュの色
    }
  } else {
    // メッシュの上にない場合、前回のグループの色を戻す
    if (previousIntersected) {
      resetGroupColor(previousIntersected);
      previousIntersected = null;
    }
  }
}

//グループ内のメッシュの色を全部変える
function changeGroupColor(group, color) {
  group.traverse((child) => {
    if (child.isMesh && child.material && child.material.color) {
      if (!previousColors.has(child)) {
        previousColors.set(child, child.material.color.getHex());
      }
      child.material.color.set(color);
    }
  });
}

//グループ内のメッシュの色を全部戻す
function resetGroupColor(group) {
  group.traverse((child) => {
    if (child.isMesh && child.material && child.material.color) {
      const originalColor = previousColors.get(child);
      if (originalColor !== undefined) {
        child.material.color.set(originalColor);
        previousColors.delete(child);
      }
    }
  });
}

//おばけ・雲・太陽・時計の針だけworldから受け取ってる
const { obake1, obake2, obake3, Sunlight, cloud, groups, groupl } =
  await buildWorld(scene);

//空のグラデーションの計算がやりやすくなる関数
function skygrad(num1, num2, col1, col2) {
  // t = performance.now() / time;
  // t += 0.01;
  const currenttime = performance.now();
  t = (currenttime - tickstarttime) / time;

  const sin = Math.sin(t);
  const adj = (sin - num1) / (num2 - num1);
  const currentColor = new THREE.Color().lerpColors(col1, col2, adj);
  return currentColor;
}

//chatのときの遅延を作る関数
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

//おしゃべりの時一文字ずつ出す関数
// infoBox.textContent = intersectedObject.name;
async function chat(str) {
  // var arrayChat = [];
  let hoge = "";
  const arrayChat = str.split(""); //文字を1文字ずつ配列に格納
  // infoBox.textContent = arrayChat[0];
  infoBox.style.color = "#543f1b"; //時計のonoffの時赤にしちゃってるから元の色に
  for (let i = 0; i < arrayChat.length; i++) {
    //文字を1文字ずつ表示
    if (hoge != "object promise") {
      await delay(80); //文字数が更新される速さを設定
      hoge += arrayChat[i];
      infoBox.textContent = hoge;
      sound2.play(); //文字と一緒にぱちぱち音鳴らすやつ
      sound2.isPlaying = false; //サウンドが重なった時エラーを出さず次のサウンドへ
      console.log("chat ->" + infoBox.textContent);
    }
  }
}

//要素数が未知なリストから要素を一つ抽出する関数
function randomlist(randomarray) {
  let random = Math.trunc(Math.random() * 100);
  // console.log(random);
  const hoge2 = randomArray.length; //配列の要素数を数えてその数条件分岐を作ってる
  for (let i = 0; i < hoge2; i++) {
    if (random % hoge2 == i) {
      get(randomArray[i]);
      // console.log(randomArray[i]);
    }
  }
}

//文字列の配列を入れたらその中からランダムで一つ選んでchatの方式で出力してくれる関数
function randomChat(randomArray) {
  let random = Math.trunc(Math.random() * 100);
  // console.log(random);
  const hoge2 = randomArray.length; //配列の要素数を数えてその数条件分岐を作ってる
  for (let i = 0; i < hoge2; i++) {
    if (random % hoge2 == i) {
      chat(randomArray[i]);
      // console.log(randomArray[i]);
    }
  }
}

tick();
tick2();

// var date = new Date();

///////////////////////////////////////////////////////////////////////////////
///ここからアニメーション！
///////////////////////////////////////////////////////////////////////////////

// 毎フレーム時に実行されるループイベント
function tick() {
  // レンダリング
  renderer.render(scene, camera);

  // 太陽を回すアニメーション
  // t = performance.now() / time;
  // t += 0.01;

  const currenttime = performance.now();
  t = (currenttime - tickstarttime) / time;

  const s = (23.4 * Math.PI) / 180; // 太陽の傾き (ラジアンで設定)
  const r = 30.0;
  const lx = r * Math.cos(t);
  const ly = r * Math.sin(t) * Math.cos(s) - 17.2;
  // const ly = r * Math.sin(t) * Math.cos(s) ;

  const lz = r * Math.sin(t) * Math.sin(s); // Z座標を一定の高さに設定
  Sunlight.position.set(lx, ly, lz).normalize().multiplyScalar(800);

  // 太陽の明度を変更（オレンジは固定で時間経過に応じて明度が変わる）
  if (ly < -17.5) {
    Sunlight.color.setHSL(0, 0, 0); // 日が沈んだときは暗く
  } else {
    const lightness = 0.5 * Math.sin(t) + 0.5; // 日が高いときは白い光、日が傾くとオレンジがかるイメージ
    const h = 20 / 360; // 色相
    const sa = 1; // 彩度
    const l = lightness; // 明度 (時間経過に応じて変化)
    Sunlight.color.setHSL(h, sa, l);
  }

  // if(Math.sin(t) > 0){
  //     Lamp.intensity = 0;
  // }else if(Math.sin(t)<= 0){
  //     Lamp.intensity = 10;
  // }

  // 空の描画
  // 色のグラデーションパターン
  const skycolor = [
    new THREE.Color(0x80e0f3), //水色
    new THREE.Color(0xb6dec9), //薄緑
    new THREE.Color(0xffc672), //黄色
    new THREE.Color(0xca6f64), //赤っぽい
    new THREE.Color(0x583572), //紫
    new THREE.Color(0x221f38), //暗--い青？
  ];

  // 空のアニメーションのキーフレーム
  const sky0 = 0.95;
  const sky1 = 0.6;
  const sky2 = 0.25;
  const sky3 = -0.1;
  const sky4 = -0.55;
  const sky5 = -0.95;

  const sin = Math.sin(t);

  // 太陽の高さごとに色を指定
  let bgColor = new THREE.Color();

  if (sin < sky5) {
    bgColor.copy(skycolor[5]);
  } else if (sky5 <= sin && sin <= sky4) {
    bgColor.copy(skygrad(sky5, sky4, skycolor[5], skycolor[4]));
  } else if (sky4 < sin && sin <= sky3) {
    bgColor.copy(skygrad(sky4, sky3, skycolor[4], skycolor[3]));
  } else if (sky3 < sin && sin <= sky2) {
    bgColor.copy(skygrad(sky3, sky2, skycolor[3], skycolor[2]));
  } else if (sky2 < sin && sin <= sky1) {
    bgColor.copy(skygrad(sky2, sky1, skycolor[2], skycolor[1]));
  } else if (sky1 < sin && sin <= sky0) {
    bgColor.copy(skygrad(sky1, sky0, skycolor[1], skycolor[0]));
  } else {
    bgColor.copy(skycolor[0]);
  }

  scene.background = bgColor;

  //雲の色も空の色から拾ってくる
  cloud.rotation.y += 0.0003; // ゆっくり回す

  // sin が -0.3〜0.1 の間で雲の色と薄さをぬるぬる変えたい
  const dayAmount = THREE.MathUtils.smoothstep(sin, -0.3, 0.1);

  //  雲の夜の色と昼の色を混ぜる
  const cloudTint = new THREE.Color(0xffff99).lerp(
    new THREE.Color(0xffffff),
    dayAmount,
  );

  // 空の色に近づける強さも割合で混ぜる
  const cloudStrength = THREE.MathUtils.lerp(0.05, 0.3, dayAmount);

  cloud.material.color.copy(bgColor).lerp(cloudTint, cloudStrength);

  // 時計のアニメーション
  groups.rotation.z = -2 * t + Math.PI; // 短針を回す
  groupl.rotation.z = 12 * (-2 * t + Math.PI); // 長針を回す

  // stoptime = requestAnimationFrame(tick);

  if (isrunning) {
    stoptime = requestAnimationFrame(tick);
  }
}

var count = 0;
var high = 1.5;
var newt = 0;
var lastSign = Math.sign(Math.sin(newt));

//tick2はおばけのアニメーション関数
//太陽や時計の動きとは連動させたくないので分けています

function tick2() {
  renderer.render(scene, camera);
  newt += 0.01;
  //newt = -Date.now() / time

  const sinValue = Math.sin(10 * newt);

  obake1.scene.position.y = -high * sinValue - 10;

  const currentSign = Math.sign(sinValue);
  if (lastSign !== currentSign) {
    count += 1;
  }
  lastSign = currentSign;

  //これでもちょっとずつ正面からずれていっちゃう・・
  if (count % 6 == 0) {
    if (count % 12 == 0) {
      obake1.scene.rotation.y += 0.2;
      // console.log(obake1.scene.rotation.y);
      // console.log('/////');
    } else {
      obake1.scene.rotation.y -= 0.2;
      // console.log(obake1.scene.rotation.y);
      // console.log('•・・・・');
    }
    high = 6.0;
  } else {
    high = 1.5;
  }

  //りんごおばけの初期座標　-14, 3, 3
  obake2.scene.position.y = sinValue + 3;
  obake2.scene.rotation.y -= 0.05;
  obake2.scene.position.z = 4 * Math.sin(2 * newt) + 3;
  obake2.scene.position.x = 4 * Math.cos(2 * newt) - 14;

  //本おばけの初期座標　6, -5, 8
  obake3.scene.position.y = sinValue - 5;
  obake3.scene.rotation.z -= 0.02;
  3;
  // obake3.scene.position.z = 4*Math.sin(2 * newt)+3;
  obake3.scene.position.x = 4 * Math.cos(2 * newt) + 6;

  requestAnimationFrame(tick2);
}

// stoptime = requestAnimationFrame(tick);
// let text = 'Hello';
