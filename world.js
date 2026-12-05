import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// 物体とライトまとめ
// scene に足すところまでをここでやって動かすものはmainになげる
export async function buildWorld(scene) {
  // テクスチャを読み込む
  const textureLoader = new THREE.TextureLoader();
  const texture1 = textureLoader.load("tree1.JPG");
  const texture2 = textureLoader.load("wood1.jpeg");
  const texture3 = textureLoader.load("grass.JPG");
  const texture4 = textureLoader.load("Jimen2.jpg");

  const material1 = new THREE.MeshStandardMaterial({
    map: texture1,
    roughness: 1,
  });

  const material2 = new THREE.MeshStandardMaterial({
    map: texture2,
    roughness: 1,
  });

  const material3 = new THREE.MeshStandardMaterial({
    map: texture3,
    roughness: 1,
  });

  const material4 = new THREE.MeshStandardMaterial({
    map: texture4,
    roughness: 1,
  });

  // 地面
  const Jimen = new THREE.Mesh(
    new THREE.CylinderGeometry(15, 16, 1.5, 8),
    // new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 })
    material3,
  );
  Jimen.name = "Jimen";
  Jimen.receiveShadow = true;
  Jimen.position.set(-1.2, -17.2, 2);
  scene.add(Jimen);

  // const Jimen2 = new THREE.Mesh(
  //     new THREE.CylinderGeometry(16, 16.8, 1.5,8),
  //     material4
  // );
  // Jimen2.position.set(-1.2, -17.2-1.5, 2);
  // scene.add(Jimen2);

  // 時計の針
  const handS = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.4, 2, 3),
    new THREE.MeshStandardMaterial({ color: 0x4f3434, roughness: 0.8 }),
  );
  handS.position.set(0, 1, 0);

  const handSp = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.2, 0.8),
    new THREE.MeshStandardMaterial({ color: 0x302b21, roughness: 0.8 }),
  );
  handSp.position.set(0, 0, -0.06);

  const groups = new THREE.Group();
  groups.add(handS);
  groups.add(handSp);
  groups.name = "ClockHandShort";
  scene.add(groups);

  const handL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.3, 3, 3),
    new THREE.MeshStandardMaterial({ color: 0x4f3434, roughness: 0.8 }),
  );
  handL.position.set(0, 1.5, 0);
  scene.add(handL);

  const handSl = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.4, 0.6),
    new THREE.MeshStandardMaterial({ color: 0xa28433, roughness: 0.1 }),
  );
  handSl.position.set(0, 0, 0);

  const groupl = new THREE.Group();
  groupl.add(handL);
  groupl.add(handSl);
  groupl.name = "ClockHandLong";
  scene.add(groupl);

  // const clockGroup = new THREE.Group();
  // clockGroup.add(handS);
  // clockGroup.add(handSp);
  // clockGroup.add(handL);
  // clockGroup.add(handSl);
  // clockGroup.name = 'Clock';
  // scene.add(clockGroup);

  // 家読み込み
  const loader = new GLTFLoader();
  const model = await loader.loadAsync(`./modelienew.gltf`);
  model.scene.name = "House";
  scene.add(model.scene);
  model.scene.position.set(-19 + 0.5, 4.4 - 17.2, -7 + 2.7);
  model.scene.scale.set(3.5, 3.5, 3.5);
  model.scene.traverse(function (model) {
    if (model.isMesh) {
      model.castShadow = true;
      model.receiveShadow = true;
    }
  });

  // const grouphouse = new THREE.Group();
  //         grouphouse.add(model);
  //         grouphouse.add(groupl);
  //         grouphouse.add(groups);
  //         groupl.name = 'HOUSEEE';
  //         scene.add(grouphouse);

  // model.scene.castShadow = true;
  // model.scene.receiveShadow = true;
  const cloud = new THREE.Mesh(
    new THREE.SphereGeometry(150, 64, 32),
    new THREE.MeshBasicMaterial({
      map: textureLoader.load("cloud.png"),
      transparent: true,
      alphaTest: 0.3, // 薄い所は影も出さない😭alpha完全に影に反映させたいけどいったん致し方なし
      side: THREE.BackSide, // 内側から見たい
      depthWrite: false,
    }),
  );

  cloud.castShadow = true;
  cloud.material.shadowSide = THREE.DoubleSide;
  cloud.raycast = () => {}; //これは物体じゃないよー
  scene.add(cloud);

  //普通のおばけ
  const obake1 = await loader.loadAsync(`./obakelow.glb`);
  obake1.scene.name = "Ghost1";
  scene.add(obake1.scene);
  obake1.scene.rotation.y = 60;
  obake1.scene.position.set(-8, 0, 10);
  obake1.scene.scale.set(2, 2, 2);

  //りんごのおばけ
  const obake2 = await loader.loadAsync(`./obakeapple2.glb`);
  obake2.scene.name = "Ghost2";
  // scene.add(obake2.scene);
  obake2.scene.rotation.y = 60;
  obake2.scene.position.set(-14, 3, 3);
  obake2.scene.scale.set(2, 2, 2);

  //本のおばけ
  const obake3 = await loader.loadAsync(`./obakebook1.glb`);
  obake3.scene.name = "Ghost3";
  // scene.add(obake3.scene);
  obake3.scene.rotation.y = 60;
  obake3.scene.position.set(6, -5, 8);
  obake3.scene.scale.set(2, 2, 2);

  const book = await loader.loadAsync(`./books6.glb`);
  book.scene.name = "Book";
  scene.add(book.scene);
  book.scene.rotation.y = 20;
  book.scene.position.set(6, -16.4, 8);
  book.scene.scale.set(1.7, 1.7, 1.7);
  book.scene.traverse(function (book) {
    if (book.isMesh) {
      book.castShadow = true;
      book.receiveShadow = true;
    }

    //ランタンのガラス部分
    const Lamplight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.45, 2, 6, 1),
      new THREE.MeshStandardMaterial({
        color: 0xff943d,
        roughness: 0,
        emissive: 0xffcb9e,
        emissiveIntensity: 1,
      }),
    );
    Lamplight.position.set(6, -12.5, 8);
    scene.add(Lamplight);

    //ランタンの灯り部分
    const Lamp = new THREE.PointLight(0xff943d, 5, 20);
    Lamp.position.set(6, -12.5, 8);
    Lamp.castShadow = true;
    Lamp.shadow.mapSize.width = 32; //低解像度の影にしてランタンの灯りのぼんやり感を出したい！
    Lamp.shadow.mapSize.height = 32;
    scene.add(Lamp);

    // const groupbook = new THREE.Group();
    // groupbook.add(book);
    // groupbook.add(Lamplight);
    // groupbook.add(Lamp);
    // groupbook.name = 'bookLamp';
    // scene.add(groupbook);

    // const lightHelper2 = new THREE.PointLightHelper(Lamp);
    // scene.add(lightHelper2);
  });

  // const exam = new THREE.Mesh(
  //     new THREE.BoxGeometry(2,2,2),
  //     material1
  // );
  // exam.name = 'exam';
  // scene.add(exam);

  // 木の葉っぱの部分
  const tree1 = new THREE.Mesh(
    new THREE.TorusKnotGeometry(5.5, 6, 20, 8, 2, 3),
    material1,
  );
  tree1.position.set(-14, -8, 3);
  tree1.rotation.z = Math.PI / 2;
  tree1.scale.set(0.55, 0.45, 0.55);
  tree1.castShadow = true;
  tree1.receiveShadow = true;
  // // scene.add(tree1);

  const apple1 = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1, 0),
    new THREE.MeshStandardMaterial({ color: 0xff8a7a }),
  );
  apple1.position.set(-12, -2.5, 5);
  // scene.add(apple1);

  const apple2 = apple1.clone();
  apple2.position.set(-15, -9, 7);
  // scene.add(apple2);

  const apple3 = apple1.clone();
  apple3.position.set(-17, -3.4, 1.5);
  // scene.add(apple3);

  //↓マテリアルごとclone使うとなぜか選択中のメッシュの色を変えるやつの挙動がおかしくなる

  // const tree1a = tree1.clone();
  // tree1a.rotation.x = Math.PI / 2;
  // tree1a.scale.set(0.5, 0.5, 0.5);
  // tree1a.castShadow = true;
  // tree1a.receiveShadow = true;
  // // scene.add(tree1);

  // const leaf = new THREE.Group();
  // leaf.add(tree1);
  // leaf.add(tree1a);
  // // scene.add(leaf);
  // leaf.scale.x = 0.9;
  // leaf.position.x = -2;
  // leaf.position.y = -0.8;
  // leaf.position.z = 0.5;

  // 木の幹
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1.2, 3.5, 6),
    material2,
  );
  trunk.position.set(-14, -15, 3);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  // trunk.name = 'Trunk';
  // scene.add(trunk);

  const Tree = new THREE.Group();
  Tree.add(tree1);
  // Tree.add(tree1a);
  Tree.add(trunk);
  Tree.add(apple1);
  Tree.add(apple2);
  Tree.add(apple3);
  Tree.name = "Tree";
  scene.add(Tree);
  // Tree.castShadow = true;
  // Tree.receiveShadow = true;

  // 太陽のあかり
  const Sunlight = new THREE.DirectionalLight(0xff8000, 3);
  Sunlight.castShadow = true;
  Sunlight.target.position.set(0, 0, 0);
  Sunlight.shadow.mapSize.width = 4096;
  Sunlight.shadow.mapSize.height = 4096;
  Sunlight.shadow.camera.near = 10;
  Sunlight.shadow.camera.far = 1000;
  Sunlight.shadow.camera.right = 100;
  Sunlight.shadow.camera.left = -100;
  Sunlight.shadow.camera.top = -100;
  Sunlight.shadow.camera.bottom = 100;
  scene.add(Sunlight);

  // 画面を全体を明るくする光源
  const light1 = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(light1);

  // 夜の間も多少の陰影は欲しい！
  // 一応一日中光ってて夜用にやや青み
  // const light2 = new THREE.DirectionalLight(0xd4fcff, 0.4);
  // light2.position.set(0, 40, 0);
  // scene.add(light2);
  // light2.castShadow = true;
  // light2.shadow.camera.far = 1000;

  // var t = performance.now() / time;

  // 太陽の場所確認
  // const lightHelper = new THREE.DirectionalLightHelper(Sunlight);
  // scene.add(lightHelper);

  // mainで使う物だけ返す
  return { obake1, obake2, obake3, Sunlight, cloud, groups, groupl };
}
