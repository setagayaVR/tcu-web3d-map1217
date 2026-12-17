// =================================
// 基本設定
// =================================

const model =
  document.getElementById("campus-model");

const loader =
  document.getElementById("loader");


// =================================
// ローディング
// =================================

model.addEventListener(
  "load",
  () => {

    loader.classList.add(
      "loaded"
    );

  }
);


model.addEventListener(
  "error",
  (event) => {

    console.error(
      "3Dモデル読み込みエラー",
      event
    );

    loader.classList.add(
      "loaded"
    );

  }
);


// =================================
// 建物データ
// =================================

const buildings = {

  building1: {

    number: "BUILDING 01",

    name: "1号館",

    image:
      "images/building01.jpg",

    facilities:
      "警備室・総合案内／事務局／研究室／一般教室／ラウンジオーク／ダイバーシティ推進室",

    student: [

      {
        label: "館内を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=300&sr=.05,1.51"
      },

      {
        label: "フロア案内",
        url: "#"
      },

      {
        label: "施設・窓口を探す",
        url: "#"
      },

      {
        label: "バリアフリー情報",
        url: "#"
      },

      {
        label: "防災情報を見る",
        url: "#"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=300&sr=.05,1.51"
      }

    ]

  },


  building2: {

    number: "BUILDING 02",

    name: "2号館",

    image:
      "images/building02.jpg",

    facilities:
      "ナノ科学技術学際研究センター／一般教室／研究室・実験室（医用工学科）",

    student: [

      {
        label: "館内を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=14&sr=1.51,1.51"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=14&sr=1.51,1.51"
      }

    ]

  },


  building3: {

    number: "BUILDING 03",

    name: "3号館",

    image:
      "images/building03.jpg",

    facilities:
      "研究室・実験室（電気電子通信工学科、情報科学科、医用工学科）／一般教室／五島メモリアルホール／歴史展示コーナー",

    student: [

      {
        label: "館内を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=68&sr=1.96,-1.48"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=68&sr=1.96,-1.48"
      }

    ]

  },


  building4: {

    number: "BUILDING 04",

    name: "4号館",

    bimAvailable: true,

    facilities:
      "研究室・実験室（建築都市デザイン学部）／製図室",

    student: [

      {
        label: "館内を見る",
        url: "https://my.matterport.com/show/?m=z2HRXkDmcsh"
      }

    ],

    admin: [

      {
        label: "現況を見る",
        url: "https://my.matterport.com/show/?m=z2HRXkDmcsh"
      },

      {
        label: "BIMを見る",
        url: "https://viewer.autodesk.com/id/dXJuOmFkc2sub2JqZWN0czpvcy5vYmplY3Q6YTM2MHZpZXdlci1wcm90ZWN0ZWQvdDE3OTI2ODY0MjJfODRiNjRhMmUtZjA2OS00NThlLTk3MDctMzE4OGE1YWYyNmQwLnJ2dA?sheetId=NWM0NzBiNjUtMDQzOC1mMTM1LTY3M2EtZGI5NTdjYWM2NGI4"
      }

    ]

  },


  building5: {

    number: "BUILDING 05",

    name: "5号館",

    image:
      "images/building05.jpg",

    facilities:
      "小講堂／実験室（建築）／研究室（都市工学科）／子育て支援センター「ぴっぴ」",

    student: [

      {
        label: "外観を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=182&sr=2.97,-.71"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=182&sr=2.97,-.71"
      }

    ]

  },


  building6: {

    number: "BUILDING 06",

    name: "6号館",

    image:
      "images/building06.jpg",

    facilities:
      "一般教室（大教室）／総合研究所／実験室（物理化学、機械系基礎）／機械系設計製図室／研究室（自然科学科、応用化学科）／学生工房",

    student: [

      {
        label: "館内を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=344&sr=2.15,-1.39"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=344&sr=2.15,-1.39"
      }

    ]

  },


  building7: {

    number: "BUILDING 07",

    name: "7号館",

    image:
      "images/building07.jpg",

    facilities:
      "研究室・実験室（都市生活学部、人間科学部）／TCUホール（大教室）／nana café／一般教室／音楽室／ピアノ室／造形室／演習室／都市フォーラム／プロジェクトスタジオ／保健・調理実習室／実習指導室／キャンパスショップ世田谷／Taki Global Floor",

    student: [

      {
        label: "館内を見る",
        url: "https://mpembed.com/show/?m=kjFQak5wPb1&mpu=2140&ga=UA-236226218-2"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://mpembed.com/show/?m=kjFQak5wPb1&mpu=2140&ga=UA-236226218-2"
      }

    ]

  },


  building8: {

    number: "BUILDING 08",

    name: "8号館（図書館）",

    image:
      "images/building08.jpg",

    facilities:
      "図書館・情報基盤センター／ラーニング・コモンズ",

    student: [

      {
        label: "B1階を見る",
        url: "https://mpembed.com/show/?m=RbtSwZh31a2&mdir=1&mpu=2140"
      },

      {
        label: "1・2階を見る",
        url: "https://mpembed.com/show/?m=bBq3qjzNpvw&mdir=1&mpu=2140"
      },

      {
        label: "3・4階を見る",
        url: "https://mpembed.com/show/?m=N6Lr3zUqk3E&mdir=1&mpu=2140"
      }

    ],

    admin: [

      {
        label: "B1階 Matterport",
        url: "https://mpembed.com/show/?m=RbtSwZh31a2&mdir=1&mpu=2140"
      },

      {
        label: "1・2階 Matterport",
        url: "https://mpembed.com/show/?m=bBq3qjzNpvw&mdir=1&mpu=2140"
      },

      {
        label: "3・4階 Matterport",
        url: "https://mpembed.com/show/?m=N6Lr3zUqk3E&mdir=1&mpu=2140"
      }

    ]

  },


  building9: {

    number: "BUILDING 09",

    name: "9号館",

    image:
      "images/building09.jpg",

    facilities:
      "アリーナ／食堂「CANTEEN RARA」／カフェテラス「Sky Cafeteria（CAFÉ SORA）」／学生クラブ本部室／ホール／シャワー室／集会室／講義室／茶室（武蔵庵）／トレーニングルーム",

    student: [

      {
        label: "館内を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=107&sr=2.39,1.53"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=107&sr=2.39,1.53"
      }

    ]

  },


  building10: {

    number: "BUILDING 10",

    name: "10号館",

    image:
      "images/building10.jpg",

    facilities:
      "実験室・研究室（機械工学科、機械システム工学科、電気電子通信工学科、都市工学科、知能情報工学科、原子力安全工学科）／創成工房／クリエイティブセンター／クリーンルーム／構造実験室／PBL教室",

    student: [

      {
        label: "館内を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=185&sr=1.51,1.32"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=185&sr=1.51,1.32"
      }

    ]

  },


  building11: {

    number: "BUILDING 11",

    name: "11号館",

    image:
      "images/building11.jpg",

    facilities:
      "ものつくり支援センター／部室",

    student: [

      {
        label: "外観を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=215&sr=1.57,.94"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=215&sr=1.57,.94"
      }

    ]

  },


  building12: {

    number: "BUILDING 12",

    name: "12号館",

    image:
      "images/building12.jpg",

    facilities:
      "実験室・研究室（機械工学科）",

    student: [

      {
        label: "外観を見る",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=130&sr=3.13,.9"
      }

    ],

    admin: [

      {
        label: "Matterport",
        url: "https://my.matterport.com/show/?m=7xcvP8f6PNC&play=0&ss=130&sr=3.13,.9"
      }

    ]

  }

};





/* =================================
   建物別・情報別ウィンドウ
================================= */

const viewerWindows =
  document.getElementById("viewer-windows");

const layerPanel =
  document.getElementById("layer-panel");

const layerPanelTitle =
  document.getElementById("layer-panel-title");

const layerItems =
  document.getElementById("layer-items");

let currentLayer = null;


// MatterportのURLのみ取得
function matterportLinks(building) {
  const seen = new Set();

  return [
    ...(building.student || []),
    ...(building.admin || [])
  ].filter(link => {
    try {
      const url = new URL(link.url);

      const valid =
        url.protocol === "https:" &&
        [
          "my.matterport.com",
          "mpembed.com"
        ].includes(url.hostname);

      if (!valid || seen.has(link.url)) {
        return false;
      }

      seen.add(link.url);
      return true;
    } catch {
      return false;
    }
  });
}


// 共通ウィンドウ生成
function createWindow(title, kind = "default") {
  const win = document.createElement("article");

  win.className =
    "viewer-window" +
    (kind === "bim" ? " bim" : "");

  const bar = document.createElement("div");
  bar.className = "viewer-window-bar";

  const heading = document.createElement("strong");
  heading.textContent = title;

  const close = document.createElement("button");
  close.type = "button";
  close.className = "viewer-window-close";
  close.textContent = "×";
  close.setAttribute(
    "aria-label",
    title + "を閉じる"
  );

  close.addEventListener("click", () => {
  win.remove();

  // すべての小窓を閉じたら全体の浸水情報に戻す
  if (!viewerWindows.querySelector(".viewer-window")) {
    window.TCUFloodInfo?.showOverview();
  }
});

  bar.append(heading, close);
  win.append(bar);

  viewerWindows.appendChild(win);

  return win;
}


/* =================================
   BIMログインウィンドウ
================================= */

function openBimLogin() {

  const win = createWindow(
    "4号館｜BIM（管理者用）",
    "bim"
  );

  win.classList.add("bim-login-window");

  const frame = document.createElement("iframe");

  frame.src = "./bim-login.html";
  frame.title = "BIM管理者認証画面";

  win.append(frame);
}


// 建物ごとの情報を直接表示
function openBuilding(buildingId, type = "all") {
  const building = buildings[buildingId];
  if (!building) return;

  viewerWindows.replaceChildren();

  // 施設情報ウィンドウ
  if (type === "all" || type === "facilities") {
    const win = createWindow(
      building.name + "｜施設情報"
    );

    // 施設情報専用のクラスを追加
win.classList.add("facility-window");

    const text = document.createElement("div");
    text.className = "viewer-window-text";
    text.textContent =
      building.facilities || "施設情報未登録";

    win.append(text);
  }

  // Matterportウィンドウ
  if (type === "all" || type === "matterport") {
    for (const link of matterportLinks(building)) {
      const win = createWindow(
        building.name + "｜" + link.label
      );

      const frame = document.createElement("iframe");
      const url = new URL(link.url);

      if (url.hostname === "my.matterport.com") {
        url.searchParams.set("play", "1");
      }

      frame.src = url.href;
      frame.title = building.name + "｜" + link.label;
      frame.loading = "lazy";
      frame.allow = "fullscreen; xr-spatial-tracking";
      frame.allowFullscreen = true;

      win.append(frame);
    }
  }

  

  // BIM：4号館の認証画面を表示
  if (
    type === "all" &&
    buildingId === "building4" &&
    building.bimAvailable
  ) {
    openBimLogin();
  }

  // 建物ピンから、同じ建物の時間割も開く（ほかの窓は維持）
  if (type === "all") {
  showTimetableLayer(buildingId);
}

// 浸水情報ONなら選択した号館の情報を表示
window.TCUFloodInfo?.showForBuilding(buildingId, createWindow);
}


// レイヤー一覧を閉じる
function closeLayerPanel() {
  layerPanel.hidden = true;
  layerPanel.classList.remove("timetable-sidebar");
  document.querySelector('[data-research-layer="timetable"]')
    ?.setAttribute("aria-pressed", "false");
  currentLayer = null;

  document.querySelectorAll("[data-layer]")
    .forEach(button => {
      button.setAttribute("aria-pressed", "false");
    });
}


// 全号館の情報一覧を表示
function showLayer(type) {
  if (currentLayer === type && !layerPanel.hidden) {
    closeLayerPanel();
    return;
  }

  currentLayer = type;
  layerPanel.classList.remove("timetable-sidebar");
  document.querySelector('[data-research-layer="timetable"]')
    ?.setAttribute("aria-pressed", "false");

  viewerWindows.replaceChildren();
window.TCUFloodInfo?.showOverview();

layerItems.replaceChildren();
layerPanel.hidden = false;

  layerPanelTitle.textContent =
    type === "matterport"
      ? "Matterport｜全号館"
      : "施設情報｜全号館";

  document.querySelectorAll("[data-layer]")
    .forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.layer === type)
      );
    });

  for (const [id, building] of Object.entries(buildings)) {
    if (
      type === "matterport" &&
      matterportLinks(building).length === 0
    ) continue;

    const item = document.createElement("button");
    item.type = "button";
    item.className = "layer-item";

    item.textContent =
      building.name +
      (type === "matterport"
        ? `（${matterportLinks(building).length}件）`
        : "");

    item.addEventListener("click", () => {
      closeLayerPanel();
      openBuilding(id, type);
    });

    layerItems.append(item);
  }
}



/* =================================
   上部レイヤーボタン
================================= */

document.querySelectorAll("[data-layer]")
  .forEach(button => {

    button.addEventListener("click", () => {
      const type = button.dataset.layer;

      // BIM：管理者ログイン画面を開く
      if (type === "bim") {
        closeLayerPanel();
        viewerWindows.replaceChildren();
        window.TCUFloodInfo?.showOverview();
        openBimLogin();
        return;
      }

      // Matterport・施設情報
      if (
        type === "matterport" ||
        type === "facilities"
      ) {
        showLayer(type);
      }

    });

  });


document.getElementById("layer-panel-close")
  .addEventListener("click", closeLayerPanel);


// 建物ピンをクリックしたとき
document.querySelectorAll("[data-building]")
  .forEach(pin => {

    pin.addEventListener("click", event => {
      if (pinPlacementMode) return;

      event.stopPropagation();

      closeLayerPanel();

      // 建物に登録された情報をまとめて表示
      openBuilding(pin.dataset.building, "all");
    });
  });

// =================================
// 建物ラベル位置設定モード
// Pキーで開始
// =================================

let pinPlacementMode =
  false;


let pinTarget =
  null;


// =================================
// キーボード操作
// =================================

document.addEventListener(
  "keydown",
  (event) => {


    // =================================
    // Pキー
    // 建物ラベル位置設定
    // =================================

    if (
      event.key.toLowerCase()
      === "p"
    ) {

      const number =
        prompt(
          "配置する建物番号を入力してください。\n例：1 または 2"
        );


      if (!number) {
        return;
      }


      const buildingId =
        "building" + number;


      const pin =
        document.querySelector(
          `[data-building="${buildingId}"]`
        );


      if (!pin) {

        alert(
          number +
          "号館のラベルがありません。"
        );

        return;

      }


      pinTarget =
        buildingId;


      pinPlacementMode =
        true;


      // モデル操作停止
      model.removeAttribute(
        "camera-controls"
      );


      model.style.cursor =
        "crosshair";

    }


    // =================================
    // Escキー
    // 配置モードキャンセル
    // =================================

    if (
      event.key === "Escape"
      &&
      pinPlacementMode
    ) {

      endPinPlacement();

    }

  }
);


// =================================
// モデルをクリックして
// ラベル座標を取得
// =================================

model.addEventListener(
  "click",
  (event) => {


    if (
      !pinPlacementMode
    ) {

      return;

    }


    const hit =
      model.positionAndNormalFromPoint(

        event.clientX,

        event.clientY

      );


    if (!hit) {

      alert(
        "モデル上をクリックしてください。"
      );

      return;

    }


    const position =
      hit.position.toString();


    const normal =
      hit.normal.toString();


    // =================================
    // ラベルをその場へ移動
    // =================================

    model.updateHotspot({

      name:
        "hotspot-" +
        pinTarget,

      position:
        position,

      normal:
        normal

    });


    // =================================
    // コンソール表示
    // =================================

    console.log(
      pinTarget,
      "position:",
      position
    );


    console.log(
      pinTarget,
      "normal:",
      normal
    );


    // =================================
    // 座標表示
    // =================================

    alert(
      "ラベル位置を取得しました。\n\n" +

      "position:\n" +
      position +

      "\n\nnormal:\n" +
      normal
    );


    endPinPlacement();

  }
);


// =================================
// 建物ラベル位置設定終了
// =================================

function endPinPlacement() {

  pinPlacementMode =
    false;


  pinTarget =
    null;


  model.setAttribute(
    "camera-controls",
    ""
  );


  model.style.cursor =
    "grab";

}


// =================================
// Cキーで現在のカメラ位置を取得
// =================================

document.addEventListener(
  "keydown",
  (event) => {


    if (
      event.key.toLowerCase()
      === "c"
    ) {

      const orbit =
        model.getCameraOrbit();


      const target =
        model.getCameraTarget();


      const fov =
        model.getFieldOfView();


      alert(
        "camera-orbit:\n" +
        orbit.toString() +

        "\n\ncamera-target:\n" +
        target.toString() +

        "\n\nfield-of-view:\n" +
        fov +
        "deg"
      );

    }

  }
);



/* =================================
   現在地を3Dマップに表示
================================= */

const locationButton =
  document.getElementById("location-open");

const locationPin =
  document.getElementById("current-location-pin");

// 実際の緯度・経度を後から入力する

const gpsAnchors = [
  {
    // 1号館
    slot: "hotspot-building1",
    lat: 35.59906348746124,
    lon: 139.65080230658728
  },
  {
    // 11号館
    slot: "hotspot-building11",
    lat: 35.59676909947398,
    lon: 139.6507689274188
  },
   {
    // 7号館
    slot: "hotspot-building7",
    lat: 35.59849358741811,
    lon: 139.6517350787581
  }
];


// 3Dモデルの座標を取得
function getModelPoint(slotName) {
  const pin = document.querySelector(
    `[slot="${slotName}"]`
  );

  if (!pin) return null;

  const [x, y, z] = pin.dataset.position
    .trim()
    .split(/\s+/)
    .map(parseFloat);

  if (![x, z].every(Number.isFinite)) return null;

  return { x, z };
}

// GPS座標を3Dモデル座標に変換

function gpsToModel(latitude, longitude) {

  const [a, b, c] = gpsAnchors;

  // 3Dモデル内の基準点
  const A = getModelPoint(a.slot);
  const B = getModelPoint(b.slot);
  const C = getModelPoint(c.slot);

  if (!A || !B || !C) return null;

  // 緯度経度をメートルに換算
  const latScale = 111320;
  const lonScale =
    111320 * Math.cos(a.lat * Math.PI / 180);

  function toMeters(lat, lon) {
    return {
      e: (lon - a.lon) * lonScale,
      n: (lat - a.lat) * latScale
    };
  }

  const bGeo = toMeters(b.lat, b.lon);
  const cGeo = toMeters(c.lat, c.lon);
  const pGeo = toMeters(latitude, longitude);

  // 3点によるアフィン変換
  const det =
    bGeo.e * cGeo.n -
    bGeo.n * cGeo.e;

  if (Math.abs(det) < 0.000001) {
    return null;
  }

  const u =
    (pGeo.e * cGeo.n -
     pGeo.n * cGeo.e) / det;

  const v =
    (bGeo.e * pGeo.n -
     bGeo.n * pGeo.e) / det;

  return {
    x: A.x +
       u * (B.x - A.x) +
       v * (C.x - A.x),

    z: A.z +
       u * (B.z - A.z) +
       v * (C.z - A.z)
  };
}


// GPS追跡
let locationWatchId = null;

function stopLocationTracking() {
  if (locationWatchId !== null) {
    navigator.geolocation.clearWatch(locationWatchId);
    locationWatchId = null;
  }


locationPin.hidden = true;
locationButton.textContent = "現在地を表示";
locationButton.setAttribute("aria-pressed", "false");
}

// ボタンをクリック
locationButton.addEventListener("click", () => {

  // 追跡中なら停止
  if (locationWatchId !== null) {
    stopLocationTracking();
    return;
  }

  if (!navigator.geolocation) {
    alert("位置情報APIに対応していません");
    return;
  }

  // 基準点が未設定なら開始しない
  if (!gpsAnchors.every(p =>
    Number.isFinite(p.lat) &&
    Number.isFinite(p.lon)
  )) {
    alert("先にGPSの基準点を設定してください");
    return;
  }

  
locationButton.textContent = "現在地を取得中...";
locationButton.setAttribute("aria-pressed", "true");


  locationWatchId =
    navigator.geolocation.watchPosition(

      // 取得成功
      (position) => {
        const { latitude, longitude, accuracy } =
          position.coords;

        const point = gpsToModel(
          latitude,
          longitude
        );

        if (!point) {
          stopLocationTracking();
          alert("座標変換に失敗しました");
          return;
        }

        // 青い点を移動
        model.updateHotspot({
          name: "hotspot-current-location",
          position: `${point.x}m 0.9m ${point.z}m`
        });

        locationPin.hidden = false;

        // 測位精度を表示
        const error = Math.round(accuracy);

        locationPin.classList.toggle(
          "is-approximate",
          accuracy > 50
        );

        locationPin.title =
          `推定現在地（精度 ±${error}m）`;

        
locationButton.textContent = "現在地を非表示";
      },

      // 取得失敗
      (error) => {
        stopLocationTracking();
        alert(
          "現在地を取得できません: " +
          error.message
        );
      },

      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 15000
      }
    );
});


/* =================================
   BIM・浸水情報・時間割
================================= */

// 説明文を追加
function addInfoText(win, message) {
  const body = document.createElement("div");
  body.className = "viewer-window-text";

  const p = document.createElement("p");
  p.textContent = message;

  body.append(p);
  win.append(body);

  return body;
}

// 公式資料へのリンクを追加
function addInfoLink(parent, label, url) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label;
  link.style.display = "block";
  link.style.marginTop = "14px";

  parent.append(link);
}

// BIM：管理者用構成の試作
function showBimLayer() {
  const win = createWindow(
    "4号館｜BIM（管理者向け）", "bim"
  );

  win.classList.add("facility-window");

  addInfoText(
    win,
    "4号館のBIMデータは登録済みです。" +
    "現在のAutodesk Viewer共有ページは、" +
    "外部サイトへの埋め込みが制限されています。" +
    "管理者認証と専用ビューアの導入を検討中です。"
  );
}


/* =================================
   3D浸水レイヤー
   実処理は js/flood-info.js に集約
================================= */

function showFloodLayer() {
  const flood = window.TCUFloodInfo;
  if (!flood) return;

  // 現在開いている号館の窓を探す
  const buildingMatch = Array.from(
    viewerWindows.querySelectorAll(".viewer-window-bar strong")
  )
    .map(el =>
      el.textContent.trim().match(/^(\d+)号館(?:｜|$)/)
    )
    .find(match => match !== null);

  // 浸水情報のON・OFFを切り替える
  flood.toggle();

  // ONにしたとき、号館の窓が開いていれば浸水情報も追加
  if (flood.isActive() && buildingMatch) {
    const buildingId = `building${buildingMatch[1]}`;
    flood.showForBuilding(buildingId, createWindow);
  }
}

// 時間割データは js/timetable.js と data/timetable-2026.json で管理
function showTimetableLayer(buildingId = null) {
  if (!window.TCUTimetable) return;
  if (buildingId) window.TCUTimetable.openBuilding(buildingId);
  else window.TCUTimetable.toggleSidebar();
}

// 上部ボタンから起動
document.querySelectorAll(
  "[data-research-layer]"
).forEach(button => {


button.addEventListener("click", () => {

  const type = button.dataset.researchLayer;

  // 浸水情報は3Dモデル上で切り替える
  if (type === "flood") {
    showFloodLayer();
    return;
  }

  if (type === "timetable") {
    showTimetableLayer();
    return;
  }

  // ほかのレイヤーは従来どおり
  closeLayerPanel();
  viewerWindows.replaceChildren();
  window.TCUFloodInfo?.showOverview();

    if (type === "bim") {
      showBimLayer();
    } else if (type === "timetable") {
      showTimetableLayer();
    }
  });
});
