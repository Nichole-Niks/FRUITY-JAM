document.addEventListener(
  "DOMContentLoaded",
  function () {
    var cv = document.getElementById("canvas"),
      last = -1;
    function over(e) {
      var r = cv.getBoundingClientRect(),
        x = ((e.clientX - r.left) * 800) / r.width,
        y = ((e.clientY - r.top) * 300) / r.height;
      return (
        x >= 17 && x <= 195 && y >= 153 && y <= 181
      );
    }
    if (!window.buyReady) {
      window.buyReady = true;
      cv.addEventListener("click", function (e) {
        if (over(e))
          window.open(
            "https://www.facebook.com/BMTfoodTradings",
            "_blank"
          );
      });
      cv.addEventListener(
        "mousemove",
        function (e) {
          cv.style.cursor = over(e)
            ? "pointer"
            : "default";
        }
      );
    }
    setInterval(function () {
      if (
        typeof exportRoot === "undefined" ||
        !exportRoot
      )
        return;
      var f = exportRoot.currentFrame,
        i =
          f < 180
            ? 0
            : f < 270
              ? 1
              : f < 360
                ? 2
                : 3;
      if (i !== last) {
        last = i;
        parent.postMessage({ flavor: i }, "*");
      }
    }, 100);
  }
);

(function (cjs, an) {
  var p; // shortcut to reference prototypes
  var lib = {};
  var ss = {};
  var img = {};
  lib.ssMetadata = [
    {
      name: "full_HTML5 Canvas_atlas_1",
      frames: [
        [1347, 906, 528, 432],
        [0, 1208, 536, 422],
        [802, 906, 543, 422],
        [1575, 1632, 466, 277],
        [1575, 1340, 473, 290],
        [538, 1330, 491, 381],
        [544, 1713, 483, 303],
        [0, 0, 800, 300],
        [802, 0, 800, 300],
        [0, 302, 800, 300],
        [802, 302, 800, 300],
        [1031, 1340, 542, 300],
        [1031, 1642, 542, 300],
        [0, 1713, 542, 300],
        [0, 604, 800, 300],
        [802, 604, 800, 300],
        [0, 906, 800, 300],
      ],
    },
    {
      name: "full_HTML5 Canvas_atlas_2",
      frames: [
        [400, 243, 245, 176],
        [808, 243, 206, 135],
        [0, 574, 169, 125],
        [0, 0, 511, 210],
        [913, 136, 96, 71],
        [374, 455, 23, 39],
        [913, 209, 1, 1],
        [916, 209, 1, 1],
        [354, 455, 18, 79],
        [980, 460, 7, 83],
        [989, 460, 7, 83],
        [1011, 136, 11, 83],
        [1003, 380, 18, 88],
        [980, 380, 21, 78],
        [0, 811, 178, 28],
        [180, 835, 178, 28],
        [756, 840, 178, 28],
        [0, 841, 178, 28],
        [171, 605, 148, 142],
        [321, 608, 146, 129],
        [913, 0, 109, 134],
        [469, 670, 117, 110],
        [955, 545, 64, 80],
        [675, 806, 79, 74],
        [955, 627, 66, 73],
        [588, 670, 58, 63],
        [956, 702, 64, 74],
        [746, 432, 57, 73],
        [648, 670, 67, 49],
        [469, 608, 55, 58],
        [647, 243, 159, 187],
        [400, 421, 135, 185],
        [808, 380, 170, 163],
        [209, 455, 143, 148],
        [513, 0, 198, 241],
        [713, 0, 198, 241],
        [0, 212, 198, 241],
        [200, 212, 198, 241],
        [0, 701, 67, 37],
        [69, 701, 67, 37],
        [360, 835, 67, 37],
        [936, 840, 67, 37],
        [189, 749, 241, 41],
        [189, 792, 241, 41],
        [766, 797, 241, 41],
        [432, 806, 241, 41],
        [537, 432, 207, 117],
        [0, 455, 207, 117],
        [746, 545, 207, 117],
        [537, 551, 207, 117],
        [588, 735, 176, 69],
        [766, 735, 188, 60],
        [746, 664, 188, 69],
        [0, 749, 187, 60],
      ],
    },
  ];

  (lib.AnMovieClip = function () {
    this.actionFrames = [];
    this.ignorePause = false;
    this.gotoAndPlay = function (positionOrLabel) {
      cjs.MovieClip.prototype.gotoAndPlay.call(
        this,
        positionOrLabel
      );
    };
    this.play = function () {
      cjs.MovieClip.prototype.play.call(this);
    };
    this.gotoAndStop = function (positionOrLabel) {
      cjs.MovieClip.prototype.gotoAndStop.call(
        this,
        positionOrLabel
      );
    };
    this.stop = function () {
      cjs.MovieClip.prototype.stop.call(this);
    };
  }).prototype = p = new cjs.MovieClip();
  // symbols:

  (lib.CachedBmp_21 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(0);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_20 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(1);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_19 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(2);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_18 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(0);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_17 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(1);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_16 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(2);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_15 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(3);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_14 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(4);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_13 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(5);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_12 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(6);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_11 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(7);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_10 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(8);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_9 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(3);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_8 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(4);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_7 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(5);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_6 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(6);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_5 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(9);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_4 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(10);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(11);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(12);
  }).prototype = p = new cjs.Sprite();

  (lib.CachedBmp_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(13);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(7);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_1_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(8);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_1_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(9);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_1_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(10);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(11);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_2_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(12);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_2_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(13);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(14);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_3_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(15);
  }).prototype = p = new cjs.Sprite();

  (lib.bg_3_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_1"]
    );
    this.gotoAndStop(16);
  }).prototype = p = new cjs.Sprite();

  (lib.button = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(14);
  }).prototype = p = new cjs.Sprite();

  (lib.button_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(15);
  }).prototype = p = new cjs.Sprite();

  (lib.button_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(16);
  }).prototype = p = new cjs.Sprite();

  (lib.button_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(17);
  }).prototype = p = new cjs.Sprite();

  (lib.f0 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(18);
  }).prototype = p = new cjs.Sprite();

  (lib.f0_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(19);
  }).prototype = p = new cjs.Sprite();

  (lib.f0_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(20);
  }).prototype = p = new cjs.Sprite();

  (lib.f0_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(21);
  }).prototype = p = new cjs.Sprite();

  (lib.f1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(22);
  }).prototype = p = new cjs.Sprite();

  (lib.f1_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(23);
  }).prototype = p = new cjs.Sprite();

  (lib.f1_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(24);
  }).prototype = p = new cjs.Sprite();

  (lib.f1_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(25);
  }).prototype = p = new cjs.Sprite();

  (lib.f2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(26);
  }).prototype = p = new cjs.Sprite();

  (lib.f2_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(27);
  }).prototype = p = new cjs.Sprite();

  (lib.f2_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(28);
  }).prototype = p = new cjs.Sprite();

  (lib.f2_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(29);
  }).prototype = p = new cjs.Sprite();

  (lib.f3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(30);
  }).prototype = p = new cjs.Sprite();

  (lib.f3_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(31);
  }).prototype = p = new cjs.Sprite();

  (lib.f3_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(32);
  }).prototype = p = new cjs.Sprite();

  (lib.f3_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(33);
  }).prototype = p = new cjs.Sprite();

  (lib.jar = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(34);
  }).prototype = p = new cjs.Sprite();

  (lib.jar_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(35);
  }).prototype = p = new cjs.Sprite();

  (lib.jar_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(36);
  }).prototype = p = new cjs.Sprite();

  (lib.jar_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(37);
  }).prototype = p = new cjs.Sprite();

  (lib.logo = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(38);
  }).prototype = p = new cjs.Sprite();

  (lib.logo_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(39);
  }).prototype = p = new cjs.Sprite();

  (lib.logo_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(40);
  }).prototype = p = new cjs.Sprite();

  (lib.logo_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(41);
  }).prototype = p = new cjs.Sprite();

  (lib.shadow = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(42);
  }).prototype = p = new cjs.Sprite();

  (lib.shadow_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(43);
  }).prototype = p = new cjs.Sprite();

  (lib.shadow_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(44);
  }).prototype = p = new cjs.Sprite();

  (lib.shadow_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(45);
  }).prototype = p = new cjs.Sprite();

  (lib.tag = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(46);
  }).prototype = p = new cjs.Sprite();

  (lib.tag_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(47);
  }).prototype = p = new cjs.Sprite();

  (lib.tag_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(48);
  }).prototype = p = new cjs.Sprite();

  (lib.tag_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(49);
  }).prototype = p = new cjs.Sprite();

  (lib.title = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(50);
  }).prototype = p = new cjs.Sprite();

  (lib.title_1 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(51);
  }).prototype = p = new cjs.Sprite();

  (lib.title_2 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(52);
  }).prototype = p = new cjs.Sprite();

  (lib.title_3 = function () {
    this.initialize(
      ss["full_HTML5 Canvas_atlas_2"]
    );
    this.gotoAndStop(53);
  }).prototype = p = new cjs.Sprite();

  (lib.title_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // title
    this.instance = new lib.title_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    188,
    60
  );

  (lib.tag_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // tag
    this.instance = new lib.tag_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    207,
    117
  );

  (lib.shadow_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // shadow
    this.instance = new lib.shadow_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    241,
    41
  );

  (lib.menu_1 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(0, 0, 0, 0);

  (lib.logo_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // logo
    this.instance = new lib.logo_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    67,
    37
  );

  (lib.jar_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // jar
    this.instance = new lib.jar_1();
    this.instance.setTransform(-99, -241);

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -99,
    -241,
    198,
    241
  );

  (lib.f3_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f3
    this.instance = new lib.f3_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    135,
    185
  );

  (lib.f2_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f2
    this.instance = new lib.f2_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    57,
    73
  );

  (lib.f1_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f1
    this.instance = new lib.f1_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    79,
    74
  );

  (lib.f0_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f0
    this.instance = new lib.f0_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    146,
    129
  );

  (lib.button_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // button
    this.instance = new lib.button_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    178,
    28
  );

  (lib.bg_3_3 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_3
    this.instance = new lib.bg_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    800,
    300
  );

  (lib.bg_2_3 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_2
    this.instance = new lib.bg_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    542,
    300
  );

  (lib.bg_1_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_1
    this.instance = new lib.bg_1_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    800,
    300
  );

  (lib.title_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // title
    this.instance_1 = new lib.title_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    188,
    69
  );

  (lib.tag_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // tag
    this.instance_1 = new lib.tag_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    207,
    117
  );

  (lib.shadow_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // shadow
    this.instance_1 = new lib.shadow_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    241,
    41
  );

  (lib.menu_1_1 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(0, 0, 0, 0);

  (lib.logo_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // logo
    this.instance_1 = new lib.logo_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    67,
    37
  );

  (lib.jar_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // jar
    this.instance_1 = new lib.jar_2();
    this.instance_1.setTransform(-99, -241);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -99,
    -241,
    198,
    241
  );

  (lib.f3_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f3
    this.instance_1 = new lib.f3_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    170,
    163
  );

  (lib.f2_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f2
    this.instance_1 = new lib.f2_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    67,
    49
  );

  (lib.f1_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f1
    this.instance_1 = new lib.f1_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    66,
    73
  );

  (lib.f0_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f0
    this.instance_1 = new lib.f0_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    109,
    134
  );

  (lib.button_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // button
    this.instance_1 = new lib.button_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    178,
    28
  );

  (lib.bg_3_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_3
    this.instance_1 = new lib.bg_3_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    800,
    300
  );

  (lib.bg_2_4 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_2
    this.instance_1 = new lib.bg_2_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    542,
    300
  );

  (lib.bg_1_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_1
    this.instance_1 = new lib.bg_1_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    800,
    300
  );

  (lib.title_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // title
    this.instance_2 = new lib.title();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    176,
    69
  );

  (lib.tag_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // tag
    this.instance_2 = new lib.tag();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    207,
    117
  );

  (lib.shadow_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // shadow
    this.instance_2 = new lib.shadow();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    241,
    41
  );

  (lib.menu_1_2 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(0, 0, 0, 0);

  (lib.logo_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // logo
    this.instance_2 = new lib.logo();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    67,
    37
  );

  (lib.jar_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // jar
    this.instance_2 = new lib.jar();
    this.instance_2.setTransform(-99, -241);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -99,
    -241,
    198,
    241
  );

  (lib.f3_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f3
    this.instance_2 = new lib.f3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    159,
    187
  );

  (lib.f2_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f2
    this.instance_2 = new lib.f2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    64,
    74
  );

  (lib.f1_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f1
    this.instance_2 = new lib.f1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    64,
    80
  );

  (lib.f0_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f0
    this.instance_2 = new lib.f0();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    148,
    142
  );

  (lib.button_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // button
    this.instance_2 = new lib.button();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    178,
    28
  );

  (lib.bg_1_6 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_1
    this.instance_2 = new lib.bg_1();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    800,
    300
  );

  (lib.title_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // title
    this.instance_3 = new lib.title_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    187,
    60
  );

  (lib.tag_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // tag
    this.instance_3 = new lib.tag_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    207,
    117
  );

  (lib.shadow_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // shadow
    this.instance_3 = new lib.shadow_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    241,
    41
  );

  (lib.menu_1_3 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(0, 0, 0, 0);

  (lib.logo_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // logo
    this.instance_3 = new lib.logo_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    67,
    37
  );

  (lib.jar_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // jar
    this.instance_3 = new lib.jar_3();
    this.instance_3.setTransform(-99, -241);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -99,
    -241,
    198,
    241
  );

  (lib.f3_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f3
    this.instance_3 = new lib.f3_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    143,
    148
  );

  (lib.f2_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f2
    this.instance_3 = new lib.f2_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    55,
    58
  );

  (lib.f1_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f1
    this.instance_3 = new lib.f1_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    58,
    63
  );

  (lib.f0_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f0
    this.instance_3 = new lib.f0_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    117,
    110
  );

  (lib.button_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // button
    this.instance_3 = new lib.button_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    178,
    28
  );

  (lib.bg_3_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_3
    this.instance_2 = new lib.bg_3_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    800,
    300
  );

  (lib.bg_2_5 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_2
    this.instance_2 = new lib.bg_2_2();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    542,
    300
  );

  (lib.bg_1_7 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // bg_1
    this.instance_3 = new lib.bg_1_3();

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3).wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    0,
    800,
    300
  );

  (lib.f3_float = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f3
    this.instance = new lib.f3_4(
      "synched",
      0,
      false
    );
    this.instance._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance)
        .wait(19)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -8 }, 33)
        .to({ y: 0 }, 14)
        .to({ y: 6 }, 15)
        .wait(10)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -8,
    135,
    199
  );

  (lib.f2_float = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f2
    this.instance = new lib.f2_4(
      "synched",
      0,
      false
    );
    this.instance._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance)
        .wait(17)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -6 }, 30)
        .to({ y: 0 }, 13)
        .to({ y: 6 }, 13)
        .wait(18)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -6,
    57,
    85
  );

  (lib.f1_float = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f1
    this.instance = new lib.f1_4(
      "synched",
      0,
      false
    );
    this.instance._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance)
        .wait(14)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -8 }, 28)
        .to({ y: 0 }, 12)
        .to({ y: 6 }, 12)
        .wait(25)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -8,
    79,
    88
  );

  (lib.f0_float = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f0
    this.instance = new lib.f0_4(
      "synched",
      0,
      false
    );
    this.instance._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance)
        .wait(12)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -6 }, 25)
        .to({ y: 0 }, 11)
        .to({ y: 6 }, 11)
        .to({ y: 0 }, 25)
        .wait(7)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -6,
    146,
    141
  );

  (lib.f3_float_1 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f3
    this.instance_1 = new lib.f3_5(
      "synched",
      0,
      false
    );
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(19)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -8 }, 33)
        .to({ y: 0 }, 14)
        .to({ y: 6 }, 15)
        .wait(10)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -8,
    170,
    177
  );

  (lib.f2_float_1 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f2
    this.instance_1 = new lib.f2_5(
      "synched",
      0,
      false
    );
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(17)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -6 }, 30)
        .to({ y: 0 }, 13)
        .to({ y: 6 }, 13)
        .wait(18)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -6,
    67,
    61
  );

  (lib.f1_float_1 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f1
    this.instance_1 = new lib.f1_5(
      "synched",
      0,
      false
    );
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(14)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -8 }, 28)
        .to({ y: 0 }, 12)
        .to({ y: 6 }, 12)
        .wait(25)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -8,
    66,
    87
  );

  (lib.f0_float_1 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f0
    this.instance_1 = new lib.f0_5(
      "synched",
      0,
      false
    );
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(12)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -6 }, 25)
        .to({ y: 0 }, 11)
        .to({ y: 6 }, 11)
        .to({ y: 0 }, 25)
        .wait(7)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -6,
    109,
    146
  );

  (lib.f3_float_2 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f3
    this.instance_2 = new lib.f3_6(
      "synched",
      0,
      false
    );
    this.instance_2._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2)
        .wait(42)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 23)
        .to({ startPosition: 0 }, 1)
        .to({ y: -8 }, 33)
        .to({ y: 0 }, 15)
        .to({ y: 6 }, 14)
        .to({ y: 0 }, 33)
        .wait(31)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -8,
    159,
    201
  );

  (lib.f2_float_2 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f2
    this.instance_2 = new lib.f2_6(
      "synched",
      0,
      false
    );
    this.instance_2._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2)
        .wait(37)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 23)
        .to({ startPosition: 0 }, 1)
        .to({ y: -6 }, 30)
        .to({ y: 0 }, 14)
        .to({ y: 6 }, 13)
        .to({ y: 0 }, 30)
        .to({ y: -6 }, 30)
        .wait(14)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -6,
    64,
    86
  );

  (lib.f1_float_2 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f1
    this.instance_2 = new lib.f1_6(
      "synched",
      0,
      false
    );
    this.instance_2._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2)
        .wait(32)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 23)
        .to({ startPosition: 0 }, 1)
        .to({ y: -8 }, 28)
        .to({ y: 0 }, 12)
        .to({ y: 6 }, 12)
        .to({ y: 0 }, 28)
        .to({ y: -8 }, 27)
        .to({ y: 0 }, 12)
        .to({ y: 6 }, 13)
        .wait(4)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -8,
    64,
    94
  );

  (lib.f0_float_2 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f0
    this.instance_2 = new lib.f0_6(
      "synched",
      0,
      false
    );
    this.instance_2._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2)
        .wait(27)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 23)
        .to({ startPosition: 0 }, 1)
        .to({ y: -6 }, 25)
        .to({ y: 0 }, 11)
        .to({ y: 6 }, 11)
        .to({ y: 0 }, 25)
        .to({ y: -6 }, 25)
        .to({ y: 0 }, 11)
        .to({ y: 6 }, 11)
        .wait(22)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -6,
    148,
    154
  );

  (lib.f3_float_3 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f3
    this.instance_3 = new lib.f3_7(
      "synched",
      0,
      false
    );
    this.instance_3._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .wait(19)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -8 }, 33)
        .to({ y: 0 }, 14)
        .wait(13)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -8,
    143,
    156
  );

  (lib.f2_float_3 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f2
    this.instance_3 = new lib.f2_7(
      "synched",
      0,
      false
    );
    this.instance_3._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .wait(17)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -6 }, 30)
        .to({ y: 0 }, 13)
        .to({ y: 6 }, 13)
        .wait(6)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -6,
    55,
    70
  );

  (lib.f1_float_3 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f1
    this.instance_3 = new lib.f1_7(
      "synched",
      0,
      false
    );
    this.instance_3._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .wait(14)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -8 }, 28)
        .to({ y: 0 }, 12)
        .to({ y: 6 }, 12)
        .wait(13)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -8,
    58,
    77
  );

  (lib.f0_float_3 = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // f0
    this.instance_3 = new lib.f0_7(
      "synched",
      0,
      false
    );
    this.instance_3._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .wait(12)
        .to({ _off: false }, 0)
        .to({ startPosition: 0 }, 10)
        .to({ startPosition: 0 }, 1)
        .to({ y: -6 }, 25)
        .to({ y: 0 }, 11)
        .to({ y: 6 }, 11)
        .wait(20)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    0,
    -6,
    117,
    122
  );

  (lib.Blueberryslide = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // menu_1
    this.instance = new lib.menu_1_3(
      "synched",
      0,
      false
    );
    this.instance.setTransform(510, 20);

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(90)
    );

    // tag
    this.instance_1 = new lib.tag_7(
      "synched",
      0,
      false
    );
    this.instance_1.setTransform(698, 67);
    this.instance_1.alpha = 0;
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(16)
        .to({ _off: false }, 0)
        .to(
          { x: 562.8, alpha: 1 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ x: 568 }, 7, cjs.Ease.get(-0.3))
        .wait(56)
    );

    // button
    this.instance_2 = new lib.button_7(
      "synched",
      0,
      false
    );
    this.instance_2.setTransform(17, 153);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(90)
    );

    // title
    this.instance_3 = new lib.title_7(
      "synched",
      0,
      false
    );
    this.instance_3.setTransform(-101, 82);
    this.instance_3.alpha = 0;
    this.instance_3._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .wait(12)
        .to({ _off: false }, 0)
        .to(
          { x: 23.8, alpha: 1 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ x: 19 }, 7, cjs.Ease.get(-0.3))
        .wait(60)
    );

    // logo
    this.instance_4 = new lib.logo_7(
      "synched",
      0,
      false
    );
    this.instance_4.setTransform(10, 6);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_4).wait(90)
    );

    // f3
    this.instance_5 = new lib.f3_float_3(
      "synched",
      19,
      false
    );
    this.instance_5.setTransform(898, 286);
    this.instance_5.alpha = 0;
    this.instance_5._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_5)
        .wait(19)
        .to({ _off: false }, 0)
        .to(
          {
            x: 669.2,
            y: 211.8,
            alpha: 1,
            startPosition: 33,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 678, y: 216, startPosition: 42 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(48)
    );

    // f2
    this.instance_6 = new lib.f2_float_3(
      "synched",
      17,
      false
    );
    this.instance_6.setTransform(291, 111);
    this.instance_6.alpha = 0;
    this.instance_6._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_6)
        .wait(17)
        .to({ _off: false }, 0)
        .to(
          {
            x: 218.2,
            y: 84.5,
            alpha: 1,
            startPosition: 31,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 221, y: 86, startPosition: 39 },
          8,
          cjs.Ease.get(-0.3)
        )
        .wait(51)
    );

    // f1
    this.instance_7 = new lib.f1_float_3(
      "synched",
      14,
      false
    );
    this.instance_7.setTransform(746, 170);
    this.instance_7.alpha = 0;
    this.instance_7._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_7)
        .wait(14)
        .to({ _off: false }, 0)
        .to(
          {
            x: 538,
            y: 148.8,
            alpha: 1,
            startPosition: 28,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 546, y: 150, startPosition: 37 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(53)
    );

    // f0
    this.instance_8 = new lib.f0_float_3(
      "synched",
      12,
      false
    );
    this.instance_8.setTransform(-222, 275);
    this.instance_8.alpha = 0;
    this.instance_8._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_8)
        .wait(12)
        .to({ _off: false }, 0)
        .to(
          {
            x: 6.8,
            y: 200.8,
            alpha: 1,
            startPosition: 26,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: -2, y: 205, startPosition: 35 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(55)
    );

    // jar
    this.instance_9 = new lib.jar_7(
      "synched",
      0,
      false
    );
    this.instance_9.setTransform(
      400,
      549,
      0.9,
      1.12
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_9)
        .to(
          { scaleX: 1, scaleY: 1, y: 255 },
          5,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 0.95, scaleY: 1.07, y: 289 },
          4,
          cjs.Ease.get(1)
        )
        .to(
          { scaleX: 1.13, scaleY: 0.85 },
          2,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 0.96, scaleY: 1.05, y: 274 },
          3,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 1.06, scaleY: 0.94, y: 289 },
          4,
          cjs.Ease.get(1)
        )
        .to(
          { scaleX: 1, scaleY: 1 },
          7,
          cjs.Ease.get(-0.4)
        )
        .wait(65)
    );

    // shadow
    this.instance_10 = new lib.shadow_7(
      "synched",
      0,
      false
    );
    this.instance_10.setTransform(280, 259);
    this.instance_10.alpha = 0;
    this.instance_10._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_10)
        .wait(9)
        .to({ _off: false }, 0)
        .to({ alpha: 1 }, 12, cjs.Ease.get(-0.6))
        .wait(69)
    );

    // bg_3
    this.instance_11 = new lib.bg_3_5(
      "synched",
      0,
      false
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_11).wait(90)
    );

    // bg_2
    this.instance_12 = new lib.bg_2_5(
      "synched",
      0,
      false
    );
    this.instance_12.setTransform(132, 0);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_12).wait(90)
    );

    // bg_1
    this.instance_13 = new lib.bg_1_7(
      "synched",
      0,
      false
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_13).wait(90)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -222,
    0,
    1263,
    549
  );

  (lib.Strawberryslide = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // menu_1
    this.instance = new lib.menu_1(
      "synched",
      0,
      false
    );
    this.instance.setTransform(510, 20);

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(102)
    );

    // tag
    this.instance_1 = new lib.tag_4(
      "synched",
      0,
      false
    );
    this.instance_1.setTransform(698, 67);
    this.instance_1.alpha = 0;
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(16)
        .to({ _off: false }, 0)
        .to(
          { x: 562.8, alpha: 1 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ x: 568 }, 7, cjs.Ease.get(-0.3))
        .wait(68)
    );

    // button
    this.instance_2 = new lib.button_4(
      "synched",
      0,
      false
    );
    this.instance_2.setTransform(17, 153);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(102)
    );

    // title
    this.instance_3 = new lib.title_4(
      "synched",
      0,
      false
    );
    this.instance_3.setTransform(-102, 82);
    this.instance_3.alpha = 0;
    this.instance_3._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .wait(12)
        .to({ _off: false }, 0)
        .to(
          { x: 22.8, alpha: 1 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ x: 18 }, 7, cjs.Ease.get(-0.3))
        .wait(72)
    );

    // logo
    this.instance_4 = new lib.logo_4(
      "synched",
      0,
      false
    );
    this.instance_4.setTransform(10, 6);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_4).wait(102)
    );

    // f3
    this.instance_5 = new lib.f3_float(
      "synched",
      19,
      false
    );
    this.instance_5.setTransform(902, 267);
    this.instance_5.alpha = 0;
    this.instance_5._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_5)
        .wait(19)
        .to({ _off: false }, 0)
        .to(
          {
            x: 673.2,
            y: 192.8,
            alpha: 1,
            startPosition: 33,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 682, y: 197, startPosition: 42 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(60)
    );

    // f2
    this.instance_6 = new lib.f2_float(
      "synched",
      17,
      false
    );
    this.instance_6.setTransform(290, 103);
    this.instance_6.alpha = 0;
    this.instance_6._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_6)
        .wait(17)
        .to({ _off: false }, 0)
        .to(
          {
            x: 217.2,
            y: 76.5,
            alpha: 1,
            startPosition: 31,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 220, y: 78, startPosition: 39 },
          8,
          cjs.Ease.get(-0.3)
        )
        .wait(63)
    );

    // f1
    this.instance_7 = new lib.f1_float(
      "synched",
      14,
      false
    );
    this.instance_7.setTransform(736, 164);
    this.instance_7.alpha = 0;
    this.instance_7._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_7)
        .wait(14)
        .to({ _off: false }, 0)
        .to(
          {
            x: 528,
            y: 142.8,
            alpha: 1,
            startPosition: 28,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 536, y: 144, startPosition: 37 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(65)
    );

    // f0
    this.instance_8 = new lib.f0_float(
      "synched",
      12,
      false
    );
    this.instance_8.setTransform(-236, 266);
    this.instance_8.alpha = 0;
    this.instance_8._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_8)
        .wait(12)
        .to({ _off: false }, 0)
        .to(
          {
            x: -7.2,
            y: 191.8,
            alpha: 1,
            startPosition: 26,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: -16, y: 196, startPosition: 35 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(67)
    );

    // jar
    this.instance_9 = new lib.jar_4(
      "synched",
      0,
      false
    );
    this.instance_9.setTransform(
      400,
      549,
      0.9,
      1.12
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_9)
        .to(
          { scaleX: 1, scaleY: 1, y: 255 },
          5,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 0.95, scaleY: 1.07, y: 289 },
          4,
          cjs.Ease.get(1)
        )
        .to(
          { scaleX: 1.13, scaleY: 0.85 },
          2,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 0.96, scaleY: 1.05, y: 274 },
          3,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 1.06, scaleY: 0.94, y: 289 },
          4,
          cjs.Ease.get(1)
        )
        .to(
          { scaleX: 1, scaleY: 1 },
          7,
          cjs.Ease.get(-0.4)
        )
        .wait(77)
    );

    // shadow
    this.instance_10 = new lib.shadow_4(
      "synched",
      0,
      false
    );
    this.instance_10.setTransform(280, 259);
    this.instance_10.alpha = 0;
    this.instance_10._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_10)
        .wait(9)
        .to({ _off: false }, 0)
        .to({ alpha: 1 }, 12, cjs.Ease.get(-0.6))
        .wait(81)
    );

    // bg_3
    this.instance_11 = new lib.bg_3_3(
      "synched",
      0,
      false
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_11).wait(102)
    );

    // bg_2
    this.instance_12 = new lib.bg_2_3(
      "synched",
      0,
      false
    );
    this.instance_12.setTransform(132, 0);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_12).wait(102)
    );

    // bg_1
    this.instance_13 = new lib.bg_1_4(
      "synched",
      0,
      false
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_13).wait(102)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -236,
    0,
    1273,
    549
  );

  (lib.Orangeslide = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // menu_1
    this.instance = new lib.menu_1_1(
      "synched",
      0,
      false
    );
    this.instance.setTransform(510, 20);

    this.timeline.addTween(
      cjs.Tween.get(this.instance).wait(102)
    );

    // tag
    this.instance_1 = new lib.tag_5(
      "synched",
      0,
      false
    );
    this.instance_1.setTransform(698, 67);
    this.instance_1.alpha = 0;
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(16)
        .to({ _off: false }, 0)
        .to(
          { x: 562.8, alpha: 1 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ x: 568 }, 7, cjs.Ease.get(-0.3))
        .wait(68)
    );

    // button
    this.instance_2 = new lib.button_5(
      "synched",
      0,
      false
    );
    this.instance_2.setTransform(17, 153);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(102)
    );

    // title
    this.instance_3 = new lib.title_5(
      "synched",
      0,
      false
    );
    this.instance_3.setTransform(-102, 75);
    this.instance_3.alpha = 0;
    this.instance_3._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .wait(12)
        .to({ _off: false }, 0)
        .to(
          { x: 22.8, alpha: 1 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ x: 18 }, 7, cjs.Ease.get(-0.3))
        .wait(72)
    );

    // logo
    this.instance_4 = new lib.logo_5(
      "synched",
      0,
      false
    );
    this.instance_4.setTransform(10, 6);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_4).wait(102)
    );

    // f3
    this.instance_5 = new lib.f3_float_1(
      "synched",
      19,
      false
    );
    this.instance_5.setTransform(884, 278);
    this.instance_5.alpha = 0;
    this.instance_5._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_5)
        .wait(19)
        .to({ _off: false }, 0)
        .to(
          {
            x: 655.2,
            y: 203.8,
            alpha: 1,
            startPosition: 33,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 664, y: 208, startPosition: 42 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(60)
    );

    // f2
    this.instance_6 = new lib.f2_float_1(
      "synched",
      17,
      false
    );
    this.instance_6.setTransform(285, 115);
    this.instance_6.alpha = 0;
    this.instance_6._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_6)
        .wait(17)
        .to({ _off: false }, 0)
        .to(
          {
            x: 212.2,
            y: 88.5,
            alpha: 1,
            startPosition: 31,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 215, y: 90, startPosition: 39 },
          8,
          cjs.Ease.get(-0.3)
        )
        .wait(63)
    );

    // f1
    this.instance_7 = new lib.f1_float_1(
      "synched",
      14,
      false
    );
    this.instance_7.setTransform(742, 165);
    this.instance_7.alpha = 0;
    this.instance_7._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_7)
        .wait(14)
        .to({ _off: false }, 0)
        .to(
          {
            x: 534,
            y: 143.8,
            alpha: 1,
            startPosition: 28,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 542, y: 145, startPosition: 37 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(65)
    );

    // f0
    this.instance_8 = new lib.f0_float_1(
      "synched",
      12,
      false
    );
    this.instance_8.setTransform(-218, 263);
    this.instance_8.alpha = 0;
    this.instance_8._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_8)
        .wait(12)
        .to({ _off: false }, 0)
        .to(
          {
            x: 10.8,
            y: 188.8,
            alpha: 1,
            startPosition: 26,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 2, y: 193, startPosition: 35 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(67)
    );

    // jar
    this.instance_9 = new lib.jar_5(
      "synched",
      0,
      false
    );
    this.instance_9.setTransform(
      400,
      549,
      0.9,
      1.12
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_9)
        .to(
          { scaleX: 1, scaleY: 1, y: 255 },
          5,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 0.95, scaleY: 1.07, y: 289 },
          4,
          cjs.Ease.get(1)
        )
        .to(
          { scaleX: 1.13, scaleY: 0.85 },
          2,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 0.96, scaleY: 1.05, y: 274 },
          3,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 1.06, scaleY: 0.94, y: 289 },
          4,
          cjs.Ease.get(1)
        )
        .to(
          { scaleX: 1, scaleY: 1 },
          7,
          cjs.Ease.get(-0.4)
        )
        .wait(77)
    );

    // shadow
    this.instance_10 = new lib.shadow_5(
      "synched",
      0,
      false
    );
    this.instance_10.setTransform(280, 259);
    this.instance_10.alpha = 0;
    this.instance_10._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_10)
        .wait(9)
        .to({ _off: false }, 0)
        .to({ alpha: 1 }, 12, cjs.Ease.get(-0.6))
        .wait(81)
    );

    // bg_3
    this.instance_11 = new lib.bg_3_4(
      "synched",
      0,
      false
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_11).wait(102)
    );

    // bg_2
    this.instance_12 = new lib.bg_2_4(
      "synched",
      0,
      false
    );
    this.instance_12.setTransform(132, 0);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_12).wait(102)
    );

    // bg_1
    this.instance_13 = new lib.bg_1_5(
      "synched",
      0,
      false
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_13).wait(102)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -218,
    0,
    1272,
    549
  );

  (lib.Mangoslide = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // menu_1
    this.instance = new lib.menu_1_2(
      "synched",
      0,
      false
    );
    this.instance.setTransform(510, 20);

    this.timeline.addTween(
      cjs.Tween.get(this.instance)
        .to({ _off: true }, 11)
        .wait(181)
    );

    // tag
    this.instance_1 = new lib.tag_6(
      "synched",
      0,
      false
    );
    this.instance_1.setTransform(698, 67);
    this.instance_1.alpha = 0;
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(34)
        .to({ _off: false }, 0)
        .to(
          { x: 562.8, alpha: 1 },
          12,
          cjs.Ease.get(-0.4)
        )
        .to({ x: 568 }, 6, cjs.Ease.get(-0.3))
        .wait(140)
    );

    // button
    this.instance_2 = new lib.button_6(
      "synched",
      0,
      false
    );
    this.instance_2.setTransform(17, 153);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2).wait(192)
    );

    // title
    this.instance_3 = new lib.title_6(
      "synched",
      0,
      false
    );
    this.instance_3.setTransform(-97, 75);
    this.instance_3.alpha = 0;
    this.instance_3._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .wait(27)
        .to({ _off: false }, 0)
        .to(
          { x: 27.8, alpha: 1 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ x: 23 }, 7, cjs.Ease.get(-0.3))
        .wait(147)
    );

    // logo
    this.instance_4 = new lib.logo_6(
      "synched",
      0,
      false
    );
    this.instance_4.setTransform(10, 6);

    this.timeline.addTween(
      cjs.Tween.get(this.instance_4).wait(192)
    );

    // f3
    this.instance_5 = new lib.f3_float_2(
      "synched",
      42,
      false
    );
    this.instance_5.setTransform(890, 266);
    this.instance_5.alpha = 0;
    this.instance_5._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_5)
        .wait(42)
        .to({ _off: false }, 0)
        .to(
          {
            x: 661.2,
            y: 191.8,
            alpha: 1,
            startPosition: 56,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 670, y: 196, startPosition: 65 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(127)
    );

    // f2
    this.instance_6 = new lib.f2_float_2(
      "synched",
      37,
      false
    );
    this.instance_6.setTransform(286, 102);
    this.instance_6.alpha = 0;
    this.instance_6._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_6)
        .wait(37)
        .to({ _off: false }, 0)
        .to(
          {
            x: 213.2,
            y: 75.5,
            alpha: 1,
            startPosition: 51,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 216, y: 77, startPosition: 60 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(132)
    );

    // f1
    this.instance_7 = new lib.f1_float_2(
      "synched",
      32,
      false
    );
    this.instance_7.setTransform(743, 162);
    this.instance_7.alpha = 0;
    this.instance_7._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_7)
        .wait(32)
        .to({ _off: false }, 0)
        .to(
          {
            x: 535,
            y: 140.8,
            alpha: 1,
            startPosition: 46,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: 543, y: 142, startPosition: 55 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(137)
    );

    // f0
    this.instance_8 = new lib.f0_float_2(
      "synched",
      27,
      false
    );
    this.instance_8.setTransform(-237, 259);
    this.instance_8.alpha = 0;
    this.instance_8._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_8)
        .wait(27)
        .to({ _off: false }, 0)
        .to(
          {
            x: -8.2,
            y: 184.8,
            alpha: 1,
            startPosition: 41,
          },
          14,
          cjs.Ease.get(-0.4)
        )
        .to(
          { x: -17, y: 189, startPosition: 50 },
          9,
          cjs.Ease.get(-0.3)
        )
        .wait(142)
    );

    // ribbon_light
    this.shape = new cjs.Shape();
    this.shape.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AgOCYIjugrIAAklIDGAlQDWAlBbgJQgCAZADCHQAEB8gFASQgGACgPAAQg4AAi8ghg"
      );
    this.shape.setTransform(342.4389, 198.7309);

    this.shape_1 = new cjs.Shape();
    this.shape_1.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AFuDcQhYgIktg8Il6hOIAAkmIE7BDQFVBECPAEQgDAYAGCHQAFB+gIAQIgNABIgTgBg"
      );
    this.shape_1.setTransform(298.3462, 201.4);

    this.shape_2 = new cjs.Shape();
    this.shape_2.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AhZCnQhqgfhxgnIhbggIAAlCIATAdQAgAjBCAfQDTBkHUAeQgCAxAFByQACBcgFAhIggACQiWAAkwhbg"
      );
    this.shape_2.setTransform(276.4286, 196.0545);

    this.shape_3 = new cjs.Shape();
    this.shape_3.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AisA0QhwgxhrggIhTgZIAAl7ICZA6QC5BJCWBJQHlDqgZCeQAFAhgLBnIgRCHQkNjnliiXg"
      );
    this.shape_3.setTransform(507.1281, 96.5);

    this.shape_4 = new cjs.Shape();
    this.shape_4.graphics
      .f("#FBE69F")
      .s()
      .p(
        "Ax0NoQj2gsi+hkQAEgJgEkxIAnAcQA1AiBDAbQDUBXEQACQAKCfgKCPQhVAAh6gWgAL8k3QjjhUkGhKIjag7IBAltIDfA+QENBODhBWQLRERASDoQgGCdAFDcQhXkArVkOg"
      );
    this.shape_4.setTransform(397.5, 132.35);

    this.shape_5 = new cjs.Shape();
    this.shape_5.graphics
      .f("#FBE69F")
      .s()
      .p(
        "A2INJQg4gVgtgWIghgSIAAlNIAEARQAMAXAmAWQB+BIFfAtQAKgMgDCaQgCCJgFAeQjagdizhBgAYOExIAAABgAXwDyQhAhViahgQnqk1y9k+QgWAnAmjHQAShlAVhsIEiBLQFbBdElBlQOoFEAbERIADF2QAAgXgegog"
      );
    this.shape_5.setTransform(397.55, 129.05);

    this.shape_6 = new cjs.Shape();
    this.shape_6.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AhtCVQgugVglgWIgcgRIAAlNIAEASQAJAXAgAWQBmBHEgAtQAJgKgECYQgCCIgDAgQi0gfiQhBg"
      );
    this.shape_6.setTransform(267.4115, 199.25);

    this.shape_7 = new cjs.Shape();
    this.shape_7.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AQ0JCQgKgQg7hPQgRhzrLkCQmJiMvyk7QAMgiAwlIIE2BOQF2BjFEBqQQKFSCLEZQALAUAEDzQACD3gRADQAGg5grhJg"
      );
    this.shape_7.setTransform(436.5605, 104);

    this.shape_8 = new cjs.Shape();
    this.shape_8.graphics
      .f("#FBE69F")
      .s()
      .p(
        "A1qOAQgjgRgcgTIgVgPIAAlNIACAQQAHAXAZATQBOA/DeAZQAFgMgCCaIgDCnQiLgQhvg3gAWHGBQghg1gPgfQkciei8hWQi7hVjhhNQiPgymdiBQn6ifmQiCQAylIADhBQALAUGCB1QJeC4DgBKQSlGHghDOQAKBGADDFQACBjgBBVg"
      );
    this.shape_8.setTransform(396.8167, 125.6);

    this.shape_9 = new cjs.Shape();
    this.shape_9.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AhFCiQgegOgXgSIgRgOIAAlMIABARQAFAQBZApQBlAuBQAFQAFgMgCCYQgBCJgCAfQhzgIhbgvg"
      );
    this.shape_9.setTransform(266.2286, 201);

    this.shape_10 = new cjs.Shape();
    this.shape_10.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AUILoQhej3qZjsQjChFkthWQkShQgsgRQlPhXlziQIkwh+QAslbAHgwQAGAfGNB7INhEMQI0C3EsCLQGKC3AFCDQAFAdABDGQACDKgIAAIAAAAg"
      );
    this.shape_10.setTransform(412.67, 101.4002);

    this.shape_11 = new cjs.Shape();
    this.shape_11.graphics
      .f("#FBE69F")
      .s()
      .p(
        "Ag0CoQgWgNgRgQIgNgMIAAlMIACARQACAQBDAhQBLAmA8gDQADgMAACZIgDCoIgIABQhQAAhCgmg"
      );
    this.shape_11.setTransform(265.4, 201.3549);

    this.shape_12 = new cjs.Shape();
    this.shape_12.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AP8IbQlGjJiWg0Qn0iHmwh+QtTj4hShpQgPgaAFjPQADhoAHhhID2BvQEaB9CvA4QgBAHETBOQF5BtD1BQQOiEwB6DqQAGAggEDEIgFDBQgSgukhiyg"
      );
    this.shape_12.setTransform(407.8175, 100.2);

    this.shape_13 = new cjs.Shape();
    this.shape_13.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AgqCoQgUgNgOgPIgKgMIAAlNIABASQACAPA5AhQA8AmAzgDQACgMAACZIgCCoIgHABQhEAAg0gmg"
      );
    this.shape_13.setTransform(265.15, 201.3549);

    this.shape_14 = new cjs.Shape();
    this.shape_14.graphics
      .f("#FBE69F")
      .s()
      .p(
        "ASxJ3QALgEgGgPQgNgdhZguQkdiVurkQQpuiVlsizQhyg4hKg0Ig0goIAcnAIA8AsQBQA4BhA1QE5CtF1BdQSOE3GTEHQB7BRAjBBQAQAggGAJQAIgOgDDhQgBBugEB0g"
      );
    this.shape_14.setTransform(403.8409, 99.95);

    this.shape_15 = new cjs.Shape();
    this.shape_15.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AgjCyQgSgMgMgPIgJgMIAGlWIABAQQACAPAvAgQAxAhAqgEQACgMgBCXIgCCuQgNACgNAAQgtAAgkgag"
      );
    this.shape_15.setTransform(264.9667, 202.1136);

    this.shape_16 = new cjs.Shape();
    this.shape_16.graphics
      .f("#FBE69F")
      .s()
      .p(
        "ASzJ3Qi7hUjqhgQnSjCjmg9Qsci5mNjNQh8g+hDg7IgtgtIAbnAIApArQA8A3BpA9QFODAJ/CsQOCDkF9DtQB5BMA1BCQAbAgACASIAAG1g"
      );
    this.shape_16.setTransform(403.55, 99.95);

    this.shape_17 = new cjs.Shape();
    this.shape_17.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AgfC0QgPgKgKgOIgIgLIAFlXIABARQAAAOAqAbQAqAdAlgJQACgNAACYIgCCuIgYAFIgMABQgfAAgbgTg"
      );
    this.shape_17.setTransform(265.3, 202.9808);

    this.shape_18 = new cjs.Shape();
    this.shape_18.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AStJ3Qi7hTjohhQnQjBjlg/QsZi5mJjMQh7g/hEg6IgtgtIAbnAIAqArQA8A3BoA8QFLDBJ8CtQN8DjF9DtQB3BLA1BCQAbAiACASIAAG0g"
      );
    this.shape_18.setTransform(401.95, 102.3);

    this.instance_9 = new lib.CachedBmp_1();
    this.instance_9.setTransform(
      259.9,
      183.85,
      0.5,
      0.5
    );

    this.instance_10 = new lib.CachedBmp_2();
    this.instance_10.setTransform(
      261.6,
      183.3,
      0.5,
      0.5
    );

    this.shape_19 = new cjs.Shape();
    this.shape_19.graphics
      .f("#FBE69F")
      .s()
      .p("AgjCuIAAmCIAKAhQAUAhAoAEIAAFjg");
    this.shape_19.setTransform(266.65, 205.5);

    this.shape_20 = new cjs.Shape();
    this.shape_20.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AR2K1Qi2hUjfhfQnAjAjag7Qr1i1lxjEQh1g+hAg3IgngrIgDkOQgCkRAFgUQAGgWAEgEQADgCAKgCQAJgDgBBSQAAApgCAqQATAXAUARQA3A1BiA6QE3C3JcCnQNWDbFvDpQByBJA2BCQAZAgAEATIABGvQgwhahahWg"
      );
    this.shape_20.setTransform(401.9214, 101.7447);

    this.instance_11 = new lib.CachedBmp_3();
    this.instance_11.setTransform(
      264.5,
      185.1,
      0.5,
      0.5
    );

    this.instance_12 = new lib.CachedBmp_4();
    this.instance_12.setTransform(
      266.2,
      185.1,
      0.5,
      0.5
    );

    this.instance_13 = new lib.CachedBmp_5();
    this.instance_13.setTransform(
      268.2,
      185.3,
      0.5,
      0.5
    );

    this.shape_21 = new cjs.Shape();
    this.shape_21.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AQJKkImGitQmsi5jOg8QrJi6lWizQhvg7g5gvIglgmIgUmeIAZAmQApAvBbA6QEdCxKUC+QMtDWFfDkQBtBFAxA9QAWAeADAUIgSFsgAS/CtQg+g4hihFQhdhErwjnIrejYIA6lsID+BHQEwBZEEBWQM/EQBSCKQALB2gJCTQgEBJgGAxQgLgNgfgag"
      );
    this.shape_21.setTransform(408.0525, 109.55);

    this.instance_14 = new lib.CachedBmp_6();
    this.instance_14.setTransform(
      283.2,
      47.6,
      0.5,
      0.5
    );

    this.instance_15 = new lib.CachedBmp_7();
    this.instance_15.setTransform(
      285.3,
      9.7,
      0.5,
      0.5
    );

    this.shape_22 = new cjs.Shape();
    this.shape_22.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AMIMdQh8hBhPgjQkah+nThwQtLj3iujCIgClxIAVAiQAiAoBQAzQDbCnKDC8QKBC9DXBjID1BxQAfAOAJAHQAEADABAMIAAAGIAOE7QhEgch2g+gARzHSQgxgyi9huQi+htwWkqQn/iTiRhQQiRhQgjgvIgpg2IAAl5QAEAAAUAqQATApCeBRQCwBjEOBPIKXDAQGKBxFEB/QFEB/BECIQAPDDgeC6QgHgSgvgwg"
      );
    this.shape_22.setTransform(407.7, 92.2);

    this.instance_16 = new lib.CachedBmp_8();
    this.instance_16.setTransform(
      289.5,
      9.1,
      0.5,
      0.5
    );

    this.instance_17 = new lib.CachedBmp_9();
    this.instance_17.setTransform(
      290.9,
      15.8,
      0.5,
      0.5
    );

    this.instance_18 = new lib.CachedBmp_10();
    this.instance_18.setTransform(
      294.4,
      72.2,
      0.5,
      0.5
    );

    this.instance_19 = new lib.CachedBmp_11();
    this.instance_19.setTransform(
      -53687091.2,
      -53687091.2,
      0.5,
      0.5
    );

    this.shape_23 = new cjs.Shape();
    this.shape_23.graphics
      .f("#FBE69F")
      .s()
      .p(
        "AE6ERQy6k9hgjyIAAkUQBpDiSKEzQJOC2CAB3IAAEjQjMibnbiHg"
      );
    this.shape_23.setTransform(398.75, 91.8);

    this.instance_20 = new lib.CachedBmp_12();
    this.instance_20.setTransform(
      -53687091.2,
      -53687091.2,
      0.5,
      0.5
    );

    this.shape_24 = new cjs.Shape();
    this.shape_24.graphics
      .f("#FBE69F")
      .s()
      .p(
        "Ag0D0QkXiCgWjFQgTirBQhyQgIDVCRBvQCxCFCNA0QCNA0A2AYIAACXIgMABQiFAAkJh9g"
      );
    this.shape_24.setTransform(335.1177, 67.3632);

    this.timeline.addTween(
      cjs.Tween.get({})
        .to({ state: [] })
        .to({ state: [{ t: this.shape }] }, 8)
        .to({ state: [{ t: this.shape }] }, 1)
        .to({ state: [{ t: this.shape_1 }] }, 1)
        .to(
          {
            state: [
              { t: this.shape_3 },
              { t: this.shape_2 },
            ],
          },
          1
        )
        .to({ state: [{ t: this.shape_4 }] }, 1)
        .to({ state: [{ t: this.shape_5 }] }, 1)
        .to(
          {
            state: [
              { t: this.shape_7 },
              { t: this.shape_6 },
            ],
          },
          1
        )
        .to({ state: [{ t: this.shape_8 }] }, 1)
        .to(
          {
            state: [
              { t: this.shape_10 },
              { t: this.shape_9 },
            ],
          },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_12 },
              { t: this.shape_11 },
            ],
          },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_14 },
              { t: this.shape_13 },
            ],
          },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_16 },
              { t: this.shape_15 },
            ],
          },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_18 },
              { t: this.shape_17 },
            ],
          },
          1
        )
        .to({ state: [{ t: this.instance_9 }] }, 1)
        .to(
          { state: [{ t: this.instance_10 }] },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_20 },
              { t: this.shape_19 },
            ],
          },
          1
        )
        .to(
          { state: [{ t: this.instance_11 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_12 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_13 }] },
          1
        )
        .to({ state: [{ t: this.shape_21 }] }, 1)
        .to(
          { state: [{ t: this.instance_14 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_15 }] },
          1
        )
        .to({ state: [{ t: this.shape_22 }] }, 1)
        .to(
          { state: [{ t: this.instance_16 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_17 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_18 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_19 }] },
          1
        )
        .to({ state: [{ t: this.shape_23 }] }, 1)
        .to(
          { state: [{ t: this.instance_20 }] },
          1
        )
        .to({ state: [{ t: this.shape_24 }] }, 1)
        .to({ state: [] }, 1)
        .wait(154)
    );

    // jar
    this.instance_21 = new lib.jar_6(
      "synched",
      0,
      false
    );
    this.instance_21.setTransform(
      400,
      549,
      0.9,
      1.12
    );
    this.instance_21._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_21)
        .wait(9)
        .to({ _off: false }, 0)
        .to(
          { scaleX: 1, scaleY: 1, y: 255 },
          7,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 0.95, scaleY: 1.07, y: 289 },
          6,
          cjs.Ease.get(1)
        )
        .to(
          { scaleX: 1.13, scaleY: 0.85 },
          2,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 0.96, scaleY: 1.05, y: 274 },
          5,
          cjs.Ease.get(-0.4)
        )
        .to(
          { scaleX: 1.06, scaleY: 0.94, y: 289 },
          5,
          cjs.Ease.get(1)
        )
        .to(
          { scaleX: 1, scaleY: 1 },
          11,
          cjs.Ease.get(-0.4)
        )
        .wait(147)
    );

    // shadow
    this.instance_22 = new lib.shadow_6(
      "synched",
      0,
      false
    );
    this.instance_22.setTransform(280, 259);
    this.instance_22.alpha = 0;
    this.instance_22._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_22)
        .wait(21)
        .to({ _off: false }, 0)
        .to({ alpha: 1 }, 12, cjs.Ease.get(-0.6))
        .wait(159)
    );

    // ribbon_dark
    this.shape_25 = new cjs.Shape();
    this.shape_25.graphics
      .f("#CC6633")
      .s()
      .p("AiBCPIANkeID2AAIgNEeg");
    this.shape_25.setTransform(385.6, 142.55);

    this.shape_26 = new cjs.Shape();
    this.shape_26.graphics
      .f("#CC6633")
      .s()
      .p(
        "AkLhzQBjgOCpgfQCqgeAaAAQAdAVAqATQgJCNgGCOQg9gDg+AFQi1AhiWAXQg8i2gGh8g"
      );
    this.shape_26.setTransform(371.85, 143.3);

    this.shape_27 = new cjs.Shape();
    this.shape_27.graphics
      .f("#CC6633")
      .s()
      .p(
        "AnxhDQCLgkFpg0QE1hEgRgDQBgAMBAAcQAsAaAAAcQAAArhnArQhRBFAOBMQhSgPh/AlQisBKh3gKQiLAHh+AjQAZjNhWhZg"
      );
    this.shape_27.setTransform(362.95, 146.85);

    this.shape_28 = new cjs.Shape();
    this.shape_28.graphics
      .f("#CC6633")
      .s()
      .p(
        "Aqyg7QCygiIaiNQGpgwgWAFQB9ASBRAFQA2AJACAcQAAAwiGA9QhsBFAOBIQhvgPixAkQjvBRi8AoQjiBBinAnQA7jyhohgg"
      );
    this.shape_28.setTransform(343.7, 155.3264);

    this.shape_29 = new cjs.Shape();
    this.shape_29.graphics
      .f("#CC6633")
      .s()
      .p(
        "AqTgWQBcgnI9i/QF4hdAfABQADAAgDACQB0ARBMgBQAxAFAGAeQgEAshyBVQhnBXAOBPQh7gCjkAvQkcBfh5A1QiTBKh8BLQAAkghVhQg"
      );
    this.shape_29.setTransform(311.15, 165.85);

    this.shape_30 = new cjs.Shape();
    this.shape_30.graphics
      .f("#CC6633")
      .s()
      .p(
        "AndAZQB8iLFHhhQE3hJAKgoQBPgYA+gPQAlgIAFApQgPAqggCHQgUCFAgBSIk6A1QkOA3hYAWQiBAyhiB7QAWlvgrAbg"
      );
    this.shape_30.setTransform(288.8, 169.6847);

    this.shape_31 = new cjs.Shape();
    this.shape_31.graphics
      .f("#CC6633")
      .s()
      .p(
        "AjCCTQgFh/AGg/QAGhpgKANQA7heB7gZQCDgeAFgkQAhgQAbgHIAFAAQAKABACAiQgHAngRB3QgKB+ADBBQgpAEhaA4QhxAigVAbQhBBYBIBeQhqg1ADiQg"
      );
    this.shape_31.setTransform(261, 185.8);

    this.shape_32 = new cjs.Shape();
    this.shape_32.graphics
      .f("#CC6633")
      .s()
      .p(
        "AFBE4IgpgBQgUgDgUAAIgqgFIgogEIgVgBIgqgGIgogEIg9gJQgSgCgUgFIgjgFQgRgEgRgBIgfgIQgWgDgUgGIgYgIIgpgQQgRgGgOgHQgMgIgJgJQgIgHgFgIQgCgDAAgGIgDgjQgBgogEgmIgCgcIgCgaIgDgjIgFg3QgEhBAChCQAKgNANgIIAZgRQAQgLASgHIAigTIAfgPQAHgDADADIgBAPIAAATIAAAnQgCA+AMA+IADACQAFAFAFACQAJADAJADIAaAEIAhAGIArAEIAWAEIAaACQAkADAkACIAgAEIAgABIAgADIAtAEIBNAFQAYAAATAFIgDAbIgBAUIgBAZIAAAfIACA7QABBnADBlIgUgCg"
      );
    this.shape_32.setTransform(276.0667, 195.95);

    this.shape_33 = new cjs.Shape();
    this.shape_33.graphics
      .f("#CC6633")
      .s()
      .p(
        "ArZDZQgLgrgFiuQgEivAAgFQARAXLVgZQLZgaAdgdQgFA1AFFGQltAmlwAcQmOAei6AAQidAAgGgVg"
      );
    this.shape_33.setTransform(351.25, 208.4471);

    this.shape_34 = new cjs.Shape();
    this.shape_34.graphics
      .f("#CC6633")
      .s()
      .p(
        "AvMFUQgJgTgIilQgHiqgFgXQCOArOwipQHZhWG8heIgDCzQgCC0AFATQkgBztXB0QlCArj/AWQicANg9AAQgjAAgCgEg"
      );
    this.shape_34.setTransform(396.85, 205.2414);

    this.instance_23 = new lib.CachedBmp_13();
    this.instance_23.setTransform(
      236.4,
      160.35,
      0.5,
      0.5
    );

    this.instance_24 = new lib.CachedBmp_14();
    this.instance_24.setTransform(
      238.65,
      155,
      0.5,
      0.5
    );

    this.shape_35 = new cjs.Shape();
    this.shape_35.graphics
      .f("#CC6633")
      .s()
      .p(
        "AjdC2QkHg5gGhNQgGhMHdhqQDtg1DwgmIAiFhInEBjQiBgPiEgeg"
      );
    this.shape_35.setTransform(291.6463, 168.95);

    this.shape_36 = new cjs.Shape();
    this.shape_36.graphics
      .f("#CC6633")
      .s()
      .p(
        "AtzA2IDageQELgnDtgzQL2imC4jeQgHgUA0BEQAaAiAaAmIAFBMQADBTgMAjQh2EXssC9Qj/A7klAqIjyAfg"
      );
    this.shape_36.setTransform(464.78, 193.3227);

    this.shape_37 = new cjs.Shape();
    this.shape_37.graphics
      .f("#CC6633")
      .s()
      .p(
        "Aj2EFQACgIgLgUQkSgphthKQghgVgOgYIgFgTIACgFQAEgKAMgLQAkggBngmQFJh2NYhrQADALASCtIASCpIusC2QADgCAAgFg"
      );
    this.shape_37.setTransform(314.45, 169.35);

    this.shape_38 = new cjs.Shape();
    this.shape_38.graphics
      .f("#CC6633")
      .s()
      .p(
        "AsEAWICygVQDbgcDHgrQJ9iIDLjfIBaCpIAQA4QAKBCgaAqQhBDerhCtQjnA3kOAqIjfAig"
      );
    this.shape_38.setTransform(470.8889, 195.25);

    this.shape_39 = new cjs.Shape();
    this.shape_39.graphics
      .f("#CC6633")
      .s()
      .p(
        "AoEDjQhcgNhYgZQivgxAVg7QgwhdNSikQGohSGyg/IArF9I1VEGg"
      );
    this.shape_39.setTransform(334.7717, 168.7);

    this.shape_40 = new cjs.Shape();
    this.shape_40.graphics
      .f("#CC6633")
      .s()
      .p(
        "AqfDFIgKjIICIgQQCngYCjgkQIGh3EMjOQAAgKAuBTIA5BnQALAkgFBEQgBAhgFAaQgOAVgmAhQhNBCh7A+QmKDKrFBXQAQgHgGjKg"
      );
    this.shape_40.setTransform(476.4781, 196.1962);

    this.shape_41 = new cjs.Shape();
    this.shape_41.graphics
      .f("#CC6633")
      .s()
      .p(
        "ADnByQINhQFMiUQClhKA9g6IBBBDQBBBHABAZQADATAAAsIgDBqQhzC8orCPQiuAtjFAjIiiAagAySBMQg1gFg+gRQh7gjgnhDQgShpO9ixQDwgtGqhKQE1g4ALgRQASCZAQDwI6PFDg"
      );
    this.shape_41.setTransform(396.9834, 184.2);

    this.shape_42 = new cjs.Shape();
    this.shape_42.graphics
      .f("#CC6633")
      .s()
      .p(
        "AFTFLQgCjUAJgEQHOhDEOh7QCIg/AqgxICvCLIgGAoQgFAyALA0QgLBHicBfQk8C+paBKIgBACQgDAAgDjDgAy+CuQAAhUgDAFQhpgFhEg0QgWgRgLgQQgJgOAIAEQhQhXQJjIQEGgzHehZQFhhFAagYQALA7gYDDQgMBggOBWI8fFcIAAhVg"
      );
    this.shape_42.setTransform(397.4125, 181.4286);

    this.shape_43 = new cjs.Shape();
    this.shape_43.graphics
      .f("#CC6633")
      .s()
      .p(
        "AtuEfIgChZQglgDgogOQhQgdgPg2QhMhcPmi8QD8gxHOhSQFVg+AbgVQBjAkAHAAIAAF2QnHBNnWBYQuqCuhJArQABgSgBhbg"
      );
    this.shape_43.setTransform(361.6811, 171.05);

    this.shape_44 = new cjs.Shape();
    this.shape_44.graphics
      .f("#CC6633")
      .s()
      .p(
        "AneCAQgKi3gKgUQFIglEph8QCUg9BTg4ICOCyIAACWQgUA5iBBLQkCCaoiBdQgQglgJi9g"
      );
    this.shape_44.setTransform(488.05, 198.45);

    this.shape_45 = new cjs.Shape();
    this.shape_45.graphics
      .f("#CC6633")
      .s()
      .p(
        "AumC4QgggBghgOQhEgZgJg0QghhZOzi5QDwgwG0hRQFFg9AfgSQALACBkApIBhAoIAAETI/bGng"
      );
    this.shape_45.setTransform(365.7944, 172.5);

    this.shape_46 = new cjs.Shape();
    this.shape_46.graphics
      .f("#CC6633")
      .s()
      .p(
        "Am8CEIgPjDQGNhMDmhuQBzg3AkgoICNCxIgKCtQgZA4h+BGQj9CMn5BJQAcg1gNigg"
      );
    this.shape_46.setTransform(492, 197.6);

    this.shape_47 = new cjs.Shape();
    this.shape_47.graphics
      .f("#CC6633")
      .s()
      .p(
        "AI8EFQgBjWADAZQGIheBug+QBug+AWgUQAWgUADAGQAMAZB/CZIADA1QABA5gEAWQhECZl0ByQh0AkiFAbIhtAUIgCjbgAz4BjQgXgGgZgOQgygfgFgpQBXh3OHjDQHBhjGyhJQI/DfAbAUQjVBgwjDpQoJBvjHAtQlLBJgqAWIAAAAQgFAAgCj1g"
      );
    this.shape_47.setTransform(398.46, 183.5);

    this.shape_48 = new cjs.Shape();
    this.shape_48.graphics
      .f("#CC6633")
      .s()
      .p(
        "AKKAuIEBhEQELhPAygxQATAmB8CLIABAsQAAAugBAJQAMB9ldB4QhtAliEAiIhvAZgAzzBQQgXgHgZgPQgwgegEgoQBZhzN9i0QG8hbGshDQIwDkAbARQjUBewXDWQoEBnjEAqQlIBDgqAWIAAAAQgFAAAFjyg"
      );
    this.shape_48.setTransform(397.2, 183.45);

    this.instance_25 = new lib.CachedBmp_15();
    this.instance_25.setTransform(
      261.6,
      113,
      0.5,
      0.5
    );

    this.shape_49 = new cjs.Shape();
    this.shape_49.graphics
      .f("#CC6633")
      .s()
      .p(
        "AMWDdICug4QCxg9ASggQARAMA8BHQA7BJgBAQQgBATAEAkQAEAogGAhQhPBxjdBTQhFAahKATIg+AQgA0RGmQAAiLgCgKQgmAAgUgiIgNgjQgFgtCug5QEqhjMPiHQOEjDFMiMQBuguBAgyQAhgYAvgpIAECDQADCWgHBrQi4DUpNC+QoOBVrfCmIp3CSIACiJg"
      );
    this.shape_49.setTransform(400.188, 163.85);

    this.shape_50 = new cjs.Shape();
    this.shape_50.graphics
      .f("#CC6633")
      .s()
      .p(
        "A0gNvQAEi0gIAGQgfAGgOggIgIgfIARgSQAggYBGgbQDdhWIFhfQO9i3ICi7QEAheBBg4IABAiIBZBrIAAC0QgLAaguAtQhcBYixBVQo4EUy5CcQmNA5iFBGQgqAWgKAVIgBARQADhcABhbgANbKLIEfh2IB/ClIACAiQAAAogCAoQgMBcjKBPQg/AahLAUIg+ARgAzbtpIgSgfIAAhNIA6hPIAIDxQgZgUgXgig"
      );
    this.shape_50.setTransform(401.5, 120.35);

    this.instance_26 = new lib.CachedBmp_16();
    this.instance_26.setTransform(
      266.2,
      13.7,
      0.5,
      0.5
    );

    this.instance_27 = new lib.CachedBmp_17();
    this.instance_27.setTransform(
      268.15,
      13.7,
      0.5,
      0.5
    );

    this.instance_28 = new lib.CachedBmp_18();
    this.instance_28.setTransform(
      271.8,
      13.7,
      0.5,
      0.5
    );

    this.shape_51 = new cjs.Shape();
    this.shape_51.graphics
      .f("#CC6633")
      .s()
      .p(
        "Ag6DPQgwgmg3hEQgyiCCshwQBVg6BggeIAfDTQgWC1gEgHQgjgBhGAlIg+AlQgNgEgZgSg"
      );
    this.shape_51.setTransform(300.0869, 37.55);

    this.shape_52 = new cjs.Shape();
    this.shape_52.graphics
      .f("#CC6633")
      .s()
      .p(
        "A0QBlIA1gZQBHgeBcgfQElhgGFg0QIrgoIYi2QENhcCdhTIAAgDQACAAANAIQAoAaB7BpQgKCag8BMQhCBVi1A/Qj8BYiAAiQj3BBmnBCQmPA/nFB7QiOAmiCAoIhmAhgARfBbIAqA5QAoBDgPA3QAAAQhDBFg"
      );
    this.shape_52.setTransform(403.9, 177.2);

    this.shape_53 = new cjs.Shape();
    this.shape_53.graphics
      .f("#CC6633")
      .s()
      .p(
        "AzSKEQCfhKFlhMQBlgXDfguQDLgsCYgnQKkh3Cwg5QA6gSBBghQBOgnBAgZQB2BJAnBDQAADbhXArQhZBDkKBcQoYC3tzB7Qh6AdkABDIjmA+gAzEq4QAEjxHaiKIAeFsQg9g0krDIQg+gehWhng"
      );
    this.shape_53.setTransform(407.35, 121.8);

    this.shape_54 = new cjs.Shape();
    this.shape_54.graphics
      .f("#CC6633")
      .s()
      .p(
        "AvXJ0QB2g1E3hAQBYgSDDgnQCwglCFghQJOhgCagxQAzgRA3gdQBDgkBVgiQBbAzA/BaQAMCDhBBeQiGBjjoBRQnRCisDBcQhqAZjeA6IjJA2QAOjygHi+gAyqpsQgOkYKjieIAFEAQjMBNlHDmQhPglg4hYg"
      );
    this.shape_54.setTransform(407.6293, 119.05);

    this.instance_29 = new lib.CachedBmp_19();
    this.instance_29.setTransform(
      290.9,
      11.7,
      0.5,
      0.5
    );

    this.instance_30 = new lib.CachedBmp_20();
    this.instance_30.setTransform(
      293,
      10.6,
      0.5,
      0.5
    );

    this.instance_31 = new lib.CachedBmp_21();
    this.instance_31.setTransform(
      293.3,
      -6,
      0.5,
      0.5
    );

    this.shape_55 = new cjs.Shape();
    this.shape_55.graphics
      .f("#CC6633")
      .s()
      .p(
        "An7DzQEKixO1jYIAAE2Qm9BMmHCdQjHg9i0hZgArCAzQgiitMNkOQgZB6BCCyQlPBRlXC8Qg7gtgzhRg"
      );
    this.shape_55.setTransform(367.0792, 21.1);

    this.shape_56 = new cjs.Shape();
    this.shape_56.graphics
      .f("#CC6633")
      .s()
      .p(
        "AlICYQEJiaOjinIgOEeQm0A3mDCEQi9hAiqhYgAthCdQgqjwMYjbQBNgCCFC8QoGB5loDzQgegag0hBg"
      );
    this.shape_56.setTransform(385.9942, 19.8489);

    this.shape_57 = new cjs.Shape();
    this.shape_57.graphics
      .f("#CC6633")
      .s()
      .p(
        "AxcDBQAaj5OMj2QBQgGBaCBQpeCYm6FLQglgkgThLgAhPAZQEJibOjimIgOEfQm0A2mDCDQi/hAiohXg"
      );
    this.shape_57.setTransform(415.2, 17.9367);

    this.shape_58 = new cjs.Shape();
    this.shape_58.graphics
      .f("#CC6633")
      .s()
      .p(
        "A1HCsQAdiuNyj+QBQgGBaCBQpeCXmtF1QgzhrAFhwgACchEQEJibOjinIgOEfQm1A3mCCDQi/hAiohXg"
      );
    this.shape_58.setTransform(440.9777, 13.3);

    this.timeline.addTween(
      cjs.Tween.get({})
        .to({ state: [] })
        .to({ state: [{ t: this.shape_25 }] }, 1)
        .to({ state: [{ t: this.shape_26 }] }, 1)
        .to({ state: [{ t: this.shape_27 }] }, 1)
        .to({ state: [{ t: this.shape_28 }] }, 1)
        .to({ state: [{ t: this.shape_29 }] }, 1)
        .to({ state: [{ t: this.shape_30 }] }, 1)
        .to({ state: [{ t: this.shape_31 }] }, 1)
        .to({ state: [{ t: this.shape_32 }] }, 1)
        .to({ state: [{ t: this.shape_33 }] }, 1)
        .to({ state: [{ t: this.shape_34 }] }, 1)
        .to(
          { state: [{ t: this.instance_23 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_24 }] },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_36 },
              { t: this.shape_35 },
            ],
          },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_38 },
              { t: this.shape_37 },
            ],
          },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_40 },
              { t: this.shape_39 },
            ],
          },
          1
        )
        .to({ state: [{ t: this.shape_41 }] }, 1)
        .to({ state: [{ t: this.shape_42 }] }, 1)
        .to(
          {
            state: [
              { t: this.shape_44 },
              { t: this.shape_43 },
            ],
          },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_46 },
              { t: this.shape_45 },
            ],
          },
          1
        )
        .to({ state: [{ t: this.shape_47 }] }, 1)
        .to({ state: [{ t: this.shape_48 }] }, 1)
        .to(
          { state: [{ t: this.instance_25 }] },
          1
        )
        .to({ state: [{ t: this.shape_49 }] }, 1)
        .to({ state: [{ t: this.shape_50 }] }, 1)
        .to(
          { state: [{ t: this.instance_26 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_27 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_28 }] },
          1
        )
        .to(
          {
            state: [
              { t: this.shape_52 },
              { t: this.shape_51 },
            ],
          },
          1
        )
        .to({ state: [{ t: this.shape_53 }] }, 1)
        .to({ state: [{ t: this.shape_54 }] }, 1)
        .to(
          { state: [{ t: this.instance_29 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_30 }] },
          1
        )
        .to(
          { state: [{ t: this.instance_31 }] },
          1
        )
        .to({ state: [{ t: this.shape_55 }] }, 1)
        .to({ state: [{ t: this.shape_56 }] }, 1)
        .to({ state: [{ t: this.shape_57 }] }, 1)
        .to({ state: [{ t: this.shape_58 }] }, 1)
        .to({ state: [] }, 1)
        .wait(154)
    );

    // bg_1
    this.instance_32 = new lib.bg_1_6(
      "synched",
      0,
      false
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_32).wait(192)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -2147483.6,
    -2147483.6,
    2148532.6,
    2148032.6
  );

  // stage content:
  (lib.full_HTML5Canvas = function (
    mode,
    startPosition,
    loop,
    reversed
  ) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {
      mango: 0,
      strawberry: 180,
      orange: 270,
      blueberry: 360,
    };
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // Blueberry
    this.instance = new lib.Blueberryslide(
      "synched",
      0,
      false
    );
    this.instance.alpha = 0;
    this.instance._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance)
        .wait(360)
        .to({ _off: false }, 0)
        .to(
          { alpha: 1, startPosition: 11 },
          11,
          cjs.Ease.get(-0.4)
        )
        .wait(79)
    );

    // Orange
    this.instance_1 = new lib.Orangeslide(
      "synched",
      0,
      false
    );
    this.instance_1.alpha = 0;
    this.instance_1._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_1)
        .wait(270)
        .to({ _off: false }, 0)
        .to(
          { alpha: 1, startPosition: 11 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ _off: true }, 91)
        .wait(78)
    );

    // Strawberry
    this.instance_2 = new lib.Strawberryslide(
      "synched",
      0,
      false
    );
    this.instance_2.alpha = 0;
    this.instance_2._off = true;

    this.timeline.addTween(
      cjs.Tween.get(this.instance_2)
        .wait(180)
        .to({ _off: false }, 0)
        .to(
          { alpha: 1, startPosition: 11 },
          11,
          cjs.Ease.get(-0.4)
        )
        .to({ _off: true }, 91)
        .wait(168)
    );

    // Mango
    this.instance_3 = new lib.Mangoslide(
      "synched",
      0,
      false
    );

    this.timeline.addTween(
      cjs.Tween.get(this.instance_3)
        .to({ _off: true }, 192)
        .wait(258)
    );

    this._renderFirstFrame();
  }).prototype = p = new lib.AnMovieClip();
  p.nominalBounds = new cjs.Rectangle(
    -2147083.6,
    -2147333.6,
    2148137.6,
    2147882.6
  );
  // library properties:
  lib.properties = {
    id: "9161C614219BAB459C6200A3D29C36A8",
    width: 800,
    height: 300,
    fps: 30,
    color: "#FFF6DF",
    opacity: 1.0,
    manifest: [
      {
        src: "images/full_HTML5 Canvas_atlas_1.png",
        id: "full_HTML5 Canvas_atlas_1",
      },
      {
        src: "images/full_HTML5 Canvas_atlas_2.png",
        id: "full_HTML5 Canvas_atlas_2",
      },
    ],
    preloads: [],
  };

  // bootstrap callback support:

  (lib.Stage = function (canvas) {
    createjs.Stage.call(this, canvas);
  }).prototype = p = new createjs.Stage();

  p.setAutoPlay = function (autoPlay) {
    this.tickEnabled = autoPlay;
  };
  p.play = function () {
    this.tickEnabled = true;
    this.getChildAt(0).gotoAndPlay(
      this.getTimelinePosition()
    );
  };
  p.stop = function (ms) {
    if (ms) this.seek(ms);
    this.tickEnabled = false;
  };
  p.seek = function (ms) {
    this.tickEnabled = true;
    this.getChildAt(0).gotoAndStop(
      (lib.properties.fps * ms) / 1000
    );
  };
  p.getDuration = function () {
    return (
      (this.getChildAt(0).totalFrames /
        lib.properties.fps) *
      1000
    );
  };

  p.getTimelinePosition = function () {
    return (
      (this.getChildAt(0).currentFrame /
        lib.properties.fps) *
      1000
    );
  };

  an.bootcompsLoaded = an.bootcompsLoaded || [];
  if (!an.bootstrapListeners) {
    an.bootstrapListeners = [];
  }

  an.bootstrapCallback = function (fnCallback) {
    an.bootstrapListeners.push(fnCallback);
    if (an.bootcompsLoaded.length > 0) {
      for (
        var i = 0;
        i < an.bootcompsLoaded.length;
        ++i
      ) {
        fnCallback(an.bootcompsLoaded[i]);
      }
    }
  };

  an.compositions = an.compositions || {};
  an.compositions[
    "9161C614219BAB459C6200A3D29C36A8"
  ] = {
    getStage: function () {
      return exportRoot.stage;
    },
    getLibrary: function () {
      return lib;
    },
    getSpriteSheet: function () {
      return ss;
    },
    getImages: function () {
      return img;
    },
  };

  an.compositionLoaded = function (id) {
    an.bootcompsLoaded.push(id);
    for (
      var j = 0;
      j < an.bootstrapListeners.length;
      j++
    ) {
      an.bootstrapListeners[j](id);
    }
  };

  an.getComposition = function (id) {
    return an.compositions[id];
  };

  an.makeResponsive = function (
    isResp,
    respDim,
    isScale,
    scaleType,
    domContainers
  ) {
    var lastW,
      lastH,
      lastS = 1;
    window.addEventListener(
      "resize",
      resizeCanvas
    );
    resizeCanvas();
    function resizeCanvas() {
      var w = lib.properties.width,
        h = lib.properties.height;
      var iw = window.innerWidth,
        ih = window.innerHeight;
      var pRatio = window.devicePixelRatio || 1,
        xRatio = iw / w,
        yRatio = ih / h,
        sRatio = 1;
      if (isResp) {
        if (
          (respDim == "width" && lastW == iw) ||
          (respDim == "height" && lastH == ih)
        ) {
          sRatio = lastS;
        } else if (!isScale) {
          if (iw < w || ih < h)
            sRatio = Math.min(xRatio, yRatio);
        } else if (scaleType == 1) {
          sRatio = Math.min(xRatio, yRatio);
        } else if (scaleType == 2) {
          sRatio = Math.max(xRatio, yRatio);
        }
      }
      domContainers[0].width = w * pRatio * sRatio;
      domContainers[0].height =
        h * pRatio * sRatio;
      domContainers.forEach(function (container) {
        container.style.width = w * sRatio + "px";
        container.style.height = h * sRatio + "px";
      });
      stage.scaleX = pRatio * sRatio;
      stage.scaleY = pRatio * sRatio;
      lastW = iw;
      lastH = ih;
      lastS = sRatio;
      stage.tickOnUpdate = false;
      stage.update();
      stage.tickOnUpdate = true;
    }
  };
  an.handleSoundStreamOnTick = function (event) {
    if (!event.paused) {
      var stageChild = stage.getChildAt(0);
      if (
        !stageChild.paused ||
        stageChild.ignorePause
      ) {
        stageChild.syncStreamSounds();
      }
    }
  };
  an.handleFilterCache = function (event) {
    if (!event.paused) {
      var target = event.target;
      if (target) {
        if (target.filterCacheList) {
          for (
            var index = 0;
            index < target.filterCacheList.length;
            index++
          ) {
            var cacheInst =
              target.filterCacheList[index];
            if (
              cacheInst.startFrame <=
                target.currentFrame &&
              target.currentFrame <=
                cacheInst.endFrame
            ) {
              cacheInst.instance.cache(
                cacheInst.x,
                cacheInst.y,
                cacheInst.w,
                cacheInst.h
              );
            }
          }
        }
      }
    }
  };
})(
  (createjs = createjs || {}),
  (AdobeAn = AdobeAn || {})
);
var createjs, AdobeAn;
