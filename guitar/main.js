
// ギターの情報を配列に入れる
let guitars = [
  {
    name: "ストラトキャスター",
    image: "image\\stratocaster.jpg",
    sound: "明るく、幅広い音を出せるギター",
    description: "3つのピックアップを搭載したモデルが多く、さまざまな音色を出せるギター。"
  },
  {
    name: "テレキャスター",
    image: "image\\telecaster.jpg",
    sound: "歯切れの良い明るい音",
    description: "シンプルな構造で、コード演奏にも向いているギター。"
  },
  {
    name: "レスポール",
    image: "image\\lespaul.jpg",
    sound: "太く、力強い音",
    description: "厚みのあるボディと、力強いサウンドが特徴のギター。"
  }
];

// カードを表示する場所を取得
let guitarList = document.querySelector("#guitarList");

// ギターの数だけカードを作る
guitars.forEach(function(guitar, index) {

  guitarList.innerHTML += `
    <div class="col-md-4 mb-4">
      <div class="card h-100">

        <img src="${guitar.image}"
             class="card-img-top"
             alt="${guitar.name}">

        <div class="card-body text-center">

          <h5 class="card-title fw-bold">
            ${guitar.name}
          </h5>

          <p class="card-text text-secondary">
            ${guitar.sound}
          </p>

          <button class="btn btn-outline-dark"
                  onclick="showGuitarDetail(${index})">
            詳細を見る
          </button>

        </div>
      </div>
    </div>
  `;
});

// 詳細を表示する関数
function showGuitarDetail(index) {

  let guitar = guitars[index];

  let guitarDetail = document.querySelector("#guitarDetail");

  guitarDetail.innerHTML = `
    <div class="card p-4 mt-3">

      <h3 class="fw-bold">${guitar.name}</h3>

      <p>${guitar.description}</p>

      <p>
        <strong>音の特徴：</strong>
        ${guitar.sound}
      </p>

      <button class="btn btn-dark"
              onclick="closeGuitarDetail()">
        閉じる
      </button>

    </div>
  `;
}

// 詳細を閉じる関数
function closeGuitarDetail() {

  let guitarDetail = document.querySelector("#guitarDetail");

  guitarDetail.innerHTML = "";
}
