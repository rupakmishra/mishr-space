
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mob=()=>innerWidth<=760;
const works=[
 {id:'runable',name:'RUNABLE',thumb:'a/rn-cover.jpg',dark:1,line:'Launch films',items:[['a/rn1.jpg','Launch campaign','https://youtu.be/laEaTYBk7XI'],['a/rn2.jpg','Product Showcase','https://youtu.be/75vT-OvesjQ'],['a/rn3.jpg','Feature Showcase','https://youtu.be/rSkGXQFSjZI'],['a/rn4.jpg','AD Film','https://youtu.be/YmbhHJ4LnO4']]},
 {id:'dezerv',name:'DEZERV',thumb:'a/dz-cover.jpg',pos:'50% 45%',line:'Product in motion',items:[['a/dz1.jpg','2025 Wealth Recap','v/dezerv-wealth-recap.mp4'],['a/rock.jpg','Cards'],['a/age.jpg','Interactive — Lottie goes here'],['a/triptych.jpg','9:16 × 3']]},
 {id:'olvy',name:'OLVY',thumb:'a/ol-cover.jpg',dark:1,pos:'50% 35%',line:'Product Films',items:[['','Product launch'],['','Launch film'],['','Event announcement'],['','Feature launch']]},
 {id:'play',name:'PLAYGROUND',thumb:'gl',dark:1,line:'AI experiments · concept films · loops',play:true,items:[['','Loop'],['','Loop'],['','Concept film'],['','Type test'],['','Loop'],['','AI experiment']]}];
const feats=[];
const PLAY=`<span class="tpl" aria-hidden="true"><span class="prl"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span></span>`;
const TH=src=>src?`<img class="im" src="${src}" alt="">`:`<div class="ph"><span class="mono">Thumbnail</span></div>`;
const ID=document.body.dataset.id,w=works.find(x=>x.id===ID),nx=works[(works.indexOf(w)+1)%works.length],DATA={"runable": {"line": "Launch films", "meta": "4 films", "T": [{"b": 0, "k": "main", "x": 146.66666666666669, "y": 230.0, "w": 917.3333333333334, "h": 516.0, "free": 1, "t": "Launch campaign", "d": "Film", "img": "a/rn1.jpg", "film": "https://youtu.be/laEaTYBk7XI", "row": "runable", "idx": 0, "sp": 1, "act": "Play film \u2192", "c": 1.0000000000000002, "s": 8.0, "ar": 1.7778, "w2": 917.3333333333334, "h2": 515.993550080624, "x2": 146.66666666666669, "dy": 0.0}, {"b": 1, "k": "main", "x": 376.0, "y": 946.0, "w": 917.3333333333334, "h": 516.0, "free": 1, "t": "Product showcase", "d": "Film", "img": "a/rn2.jpg", "film": "https://youtu.be/75vT-OvesjQ", "row": "runable", "idx": 1, "sp": 1, "act": "Play film \u2192", "c": 3.0, "s": 8.0, "ar": 1.7778, "w2": 917.3333333333334, "h2": 515.993550080624, "x2": 376.0, "dy": 0.0}, {"b": 2, "k": "main", "x": 146.66666666666669, "y": 1662.0, "w": 917.3333333333334, "h": 516.0, "free": 1, "t": "Feature showcase", "d": "Film", "img": "a/rn3.jpg", "film": "https://youtu.be/rSkGXQFSjZI", "row": "runable", "idx": 2, "sp": 1, "act": "Play film \u2192", "c": 1.0000000000000002, "s": 8.0, "ar": 1.7778, "w2": 917.3333333333334, "h2": 515.993550080624, "x2": 146.66666666666669, "dy": 0.0}, {"b": 3, "k": "main", "x": 376.0, "y": 2378.0, "w": 917.3333333333334, "h": 516.0, "free": 1, "t": "AD film", "d": "Film", "img": "a/rn4-art.jpg", "film": "https://youtu.be/YmbhHJ4LnO4", "row": "runable", "idx": 3, "sp": 1, "act": "Play film \u2192", "c": 3.0, "s": 8.0, "ar": 1.7778, "w2": 917.3333333333334, "h2": 515.993550080624, "x2": 376.0, "dy": 0.0}], "H": 3294.0, "tight": 1, "G": [[0.0, 626.0], [0.0, 626.0], [0.0, 626.0], [0.0, 626.0]]}, "dezerv": {"line": "Product in motion", "meta": "2 interactive \u00b7 6 app films \u00b7 7 loops", "T": [{"k": "main", "x": 490.6666666666667, "y": 230, "w": 458.6666666666667, "h": 610, "t": "2025 Wealth Recap", "d": "Interactive story \u00b7 8 chapters", "recap": 1, "act": "Tap the card \u2192", "b": 0, "c": 4, "s": 4, "ar": 0.7519, "w2": 458.6666666666667, "h2": 610.0101963913642, "x2": 490.6666666666667, "dy": 0}, {"k": "sm", "x": 720.0, "y": 1130, "w": 458.6666666666667, "h": 258.0, "sp": 1, "vid": "v/dz/dz4-screens.mp4", "img": "a/dz/dz4-screens.jpg", "b": 1, "c": 6, "s": 4, "ar": 1.7778, "w2": 458.6666666666667, "h2": 257.996775040312, "x2": 720.0, "dy": 0}, {"k": "sm", "x": 261.33333333333337, "y": 1050, "w": 344.0, "h": 79.10160427807487, "sp": 1.1, "lot": "l/dz/entry.json", "b": 1, "c": 2, "s": 3, "ar": 4.3488, "w2": 344.0, "h2": 79.10228108903605, "x2": 261.33333333333337, "dy": -80}, {"k": "sm", "x": 376.0, "y": 1380, "w": 229.33333333333334, "h": 229.33333333333334, "sp": 0.92, "vid": "v/dz/dz2-recap2.mp4", "img": "a/dz/dz2-recap2.jpg", "b": 1, "c": 3, "s": 2, "ar": 1.0, "w2": 229.33333333333334, "h2": 229.33333333333334, "x2": 376.0, "dy": 250}, {"k": "main", "x": 376.0, "y": 2030, "w": 688.0, "h": 387.0, "cvm": 1, "extra": 200, "b": 2, "c": 3, "s": 6, "ar": 1.7778, "w2": 688.0, "h2": 386.995162560468, "x2": 376.0, "dy": 0}, {"k": "sm", "x": 261.33333333333337, "y": 2930, "w": 344.0, "h": 344.0, "sp": 1, "vid": "v/dz/dz3-assistant2.mp4", "img": "a/dz/dz3-assistant2.jpg", "b": 3, "c": 2, "s": 3, "ar": 1.0, "w2": 344.0, "h2": 344.0, "x2": 261.33333333333337, "dy": 0}, {"k": "sm", "x": 949.3333333333334, "y": 2870, "w": 229.33333333333334, "h": 305.77777777777777, "sp": 0.9, "vid": "v/dz/dz5-assets.mp4", "img": "a/dz/dz5-assets.jpg", "b": 3, "c": 8, "s": 2, "ar": 0.75, "w2": 229.33333333333334, "h2": 305.77777777777777, "x2": 949.3333333333334, "dy": -60}, {"k": "sm", "x": 1293.3333333333335, "y": 3260, "w": 114.66666666666667, "h": 114.66666666666667, "sp": 1.1, "lot": "l/dz/callflow.json", "b": 3, "c": 11, "s": 1, "ar": 1.0, "w2": 114.66666666666667, "h2": 114.66666666666667, "x2": 1293.3333333333335, "dy": 330}, {"k": "sm", "x": 949.3333333333334, "y": 3830, "w": 229.33333333333334, "h": 305.77777777777777, "sp": 1, "vid": "v/dz/dz6-credit.mp4", "img": "a/dz/dz6-credit.jpg", "b": 4, "c": 8, "s": 2, "ar": 0.75, "w2": 229.33333333333334, "h2": 305.77777777777777, "x2": 949.3333333333334, "dy": 0}, {"k": "sm", "x": 261.33333333333337, "y": 3810, "w": 172.0, "h": 133.8111888111888, "sp": 0.92, "free": 1, "lot": "l/dz/credit.json", "b": 4, "c": 2.0000000000000004, "s": 1.5, "ar": 1.2854, "w2": 172.0, "h2": 133.81048700793525, "x2": 261.33333333333337, "dy": -20}, {"k": "sm", "x": 605.3333333333334, "y": 4230, "w": 114.66666666666667, "h": 114.66666666666667, "sp": 1.08, "lot": "l/dz/goals.json", "b": 4, "c": 5, "s": 1, "ar": 1.0, "w2": 114.66666666666667, "h2": 114.66666666666667, "x2": 605.3333333333334, "dy": 400}, {"k": "sm", "x": 1178.6666666666667, "y": 4300, "w": 114.66666666666667, "h": 114.66666666666667, "sp": 1.1, "lot": "l/dz/biometric.json", "b": 4, "c": 10, "s": 1, "ar": 1.0, "w2": 114.66666666666667, "h2": 114.66666666666667, "x2": 1178.6666666666667, "dy": 470}, {"k": "sm", "x": 261.33333333333337, "y": 4730, "w": 229.33333333333334, "h": 323.26241134751774, "sp": 1, "dark": 1, "lot": "l/dz/corpus.json", "b": 5, "c": 2, "s": 2, "ar": 0.7094, "w2": 229.33333333333334, "h2": 323.2778874165962, "x2": 261.33333333333337, "dy": 0}, {"k": "sm", "x": 834.6666666666667, "y": 4910, "w": 344.0, "h": 283.6170212765957, "sp": 1.08, "dark": 1, "lot": "l/dz/building.json", "b": 5, "c": 7, "s": 3, "ar": 1.2129, "w2": 344.0, "h2": 283.6177755791903, "x2": 834.6666666666667, "dy": 180}, {"k": "sm", "x": 1178.6666666666667, "y": 4690, "w": 172.0, "h": 172.0, "sp": 1.1, "free": 1, "lot": "l/dz/report.json", "b": 5, "c": 10.0, "s": 1.5, "ar": 1.0, "w2": 172.0, "h2": 172.0, "x2": 1178.6666666666667, "dy": -40}, {"k": "sm", "x": 376.0, "y": 5630, "w": 344.0, "h": 344.0, "sp": 1, "vid": "v/dz/dz7-end.mp4", "img": "a/dz/dz7-end.jpg", "b": 6, "c": 3, "s": 3, "ar": 1.0, "w2": 344.0, "h2": 344.0, "x2": 376.0, "dy": 0}, {"k": "sm", "x": 949.3333333333334, "y": 5800, "w": 114.66666666666667, "h": 91.61036639857015, "sp": 1.1, "lot": "l/dz/boost.json", "b": 6, "c": 8, "s": 1, "ar": 1.2517, "w2": 114.66666666666667, "h2": 91.60874543953557, "x2": 949.3333333333334, "dy": 170}], "H": 6530, "one": 1, "G": [[0, 720.0], [-80, 479.3], [0, 697.0], [-60, 444.7], [-20, 584.7], [-40, 463.6], [0, 344.0]]}, "olvy": {"line": "Product Films", "meta": "4 films", "T": [{"b": 0, "k": "main", "x": 146.66666666666669, "y": 230.0, "w": 917.3333333333334, "h": 516.0, "free": 1, "t": "Product launch", "d": "Film", "img": "a/ol/ol1.jpg", "film": "https://youtu.be/2K6y0vMLjwI", "row": null, "idx": 0, "sp": 1, "act": "Play film \u2192", "c": 1.0000000000000002, "s": 8.0, "ar": 1.7778, "w2": 917.3333333333334, "h2": 515.993550080624, "x2": 146.66666666666669, "dy": 0.0}, {"b": 1, "k": "main", "x": 376.0, "y": 946.0, "w": 917.3333333333334, "h": 516.0, "free": 1, "t": "Launch film", "d": "Film", "img": "a/ol/ol2.jpg", "film": "https://youtu.be/H-nlzO0_9R4", "row": null, "idx": 1, "sp": 1, "act": "Play film \u2192", "c": 3.0, "s": 8.0, "ar": 1.7778, "w2": 917.3333333333334, "h2": 515.993550080624, "x2": 376.0, "dy": 0.0}, {"b": 2, "k": "main", "x": 146.66666666666669, "y": 1662.0, "w": 917.3333333333334, "h": 516.0, "free": 1, "t": "Event announcement", "d": "Film", "img": "a/ol/ol3.jpg", "film": "https://youtu.be/oOWgAcuFpBc", "row": null, "idx": 2, "sp": 1, "act": "Play film \u2192", "c": 1.0000000000000002, "s": 8.0, "ar": 1.7778, "w2": 917.3333333333334, "h2": 515.993550080624, "x2": 146.66666666666669, "dy": 0.0}, {"b": 3, "k": "main", "x": 376.0, "y": 2378.0, "w": 917.3333333333334, "h": 516.0, "free": 1, "t": "Feature launch", "d": "Film", "img": "a/ol/ol4.jpg", "film": "https://youtu.be/4r961h8gYpw", "row": null, "idx": 3, "sp": 1, "act": "Play film \u2192", "c": 3.0, "s": 8.0, "ar": 1.7778, "w2": 917.3333333333334, "h2": 515.993550080624, "x2": 376.0, "dy": 0.0}], "H": 3294.0, "tight": 1, "G": [[0.0, 626.0], [0.0, 626.0], [0.0, 626.0], [0.0, 626.0]]}, "play": {"line": "Experiments \u00b7 loops from across projects", "meta": "29 pieces", "T": [{"k": "sm", "x": 146.66666666666669, "y": 250, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg26.mp4", "img": "a/pg/pg26.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 146.66666666666669}, {"k": "sm", "x": 720.0, "y": 652.5, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg37.mp4", "img": "a/pg/pg37.jpg", "sp": 1.02, "c": 6.0, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 720.0}, {"k": "sm", "x": 548.0, "y": 1055.0, "w": 344.0, "h": 498.5507246376812, "free": 1, "vid": "v/pg/pg07.mp4", "img": "a/pg/pg07.jpg", "sp": 0.98, "c": 4.5, "s": 3.0, "ar": 0.69, "w2": 344.0, "h2": 498.5507246376812, "x2": 548.0}, {"k": "sm", "x": 834.6666666666667, "y": 1633.5507246376812, "w": 458.6666666666667, "h": 344.00000000000006, "free": 1, "vid": "v/pg/pg32.mp4", "img": "a/pg/pg32.jpg", "sp": 1.02, "c": 7.0, "s": 4.0, "ar": 1.3333, "w2": 458.6666666666667, "h2": 344.0086002150054, "x2": 834.6666666666667}, {"k": "sm", "x": 146.66666666666669, "y": 2057.5507246376815, "w": 229.33333333333334, "h": 229.33333333333334, "free": 1, "vid": "v/pg/pg13.mp4", "img": "a/pg/pg13.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 2.0, "ar": 1.0, "w2": 229.33333333333334, "h2": 229.33333333333334, "x2": 146.66666666666669}, {"k": "sm", "x": 490.6666666666667, "y": 2366.884057971015, "w": 458.6666666666667, "h": 458.6666666666667, "free": 1, "vid": "v/pg/pg10.mp4", "img": "a/pg/pg10.jpg", "sp": 1.02, "c": 4.0, "s": 4.0, "ar": 1.0, "w2": 458.6666666666667, "h2": 458.6666666666667, "x2": 490.6666666666667}, {"k": "sm", "x": 146.66666666666669, "y": 2905.550724637682, "w": 458.6666666666667, "h": 458.6666666666667, "free": 1, "vid": "v/pg/pg36.mp4", "img": "a/pg/pg36.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 4.0, "ar": 1.0, "w2": 458.6666666666667, "h2": 458.6666666666667, "x2": 146.66666666666669}, {"k": "sm", "x": 720.0, "y": 3444.217391304349, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg01.mp4", "img": "a/pg/pg01.jpg", "sp": 1.02, "c": 6.0, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 720.0}, {"k": "sm", "x": 490.6666666666667, "y": 3846.717391304349, "w": 458.6666666666667, "h": 344.00000000000006, "free": 1, "vid": "v/pg/pg35.mp4", "img": "a/pg/pg35.jpg", "sp": 0.98, "c": 4.0, "s": 4.0, "ar": 1.3333, "w2": 458.6666666666667, "h2": 344.0086002150054, "x2": 490.6666666666667}, {"k": "sm", "x": 834.6666666666667, "y": 4270.717391304349, "w": 458.6666666666667, "h": 458.6666666666667, "free": 1, "vid": "v/pg/pg11.mp4", "img": "a/pg/pg11.jpg", "sp": 1.02, "c": 7.0, "s": 4.0, "ar": 1.0, "w2": 458.6666666666667, "h2": 458.6666666666667, "x2": 834.6666666666667}, {"k": "sm", "x": 146.66666666666669, "y": 4809.384057971016, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg34.mp4", "img": "a/pg/pg34.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 146.66666666666669}, {"k": "sm", "x": 490.6666666666667, "y": 5211.884057971016, "w": 458.6666666666667, "h": 344.00000000000006, "free": 1, "vid": "v/pg/pg30.mp4", "img": "a/pg/pg30.jpg", "sp": 1.02, "c": 4.0, "s": 4.0, "ar": 1.3333, "w2": 458.6666666666667, "h2": 344.0086002150054, "x2": 490.6666666666667}, {"k": "sm", "x": 146.66666666666669, "y": 5635.884057971016, "w": 458.6666666666667, "h": 458.6666666666667, "free": 1, "vid": "v/pg/pg23.mp4", "img": "a/pg/pg23.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 4.0, "ar": 1.0, "w2": 458.6666666666667, "h2": 458.6666666666667, "x2": 146.66666666666669}, {"k": "sm", "x": 720.0, "y": 6174.550724637683, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg19.mp4", "img": "a/pg/pg19.jpg", "sp": 1.02, "c": 6.0, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 720.0}, {"k": "sm", "x": 433.33333333333337, "y": 6577.050724637683, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg31.mp4", "img": "a/pg/pg31.jpg", "sp": 0.98, "c": 3.5, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 433.33333333333337}, {"k": "sm", "x": 1064.0, "y": 6979.550724637683, "w": 229.33333333333334, "h": 229.33333333333334, "free": 1, "vid": "v/pg/pg24.mp4", "img": "a/pg/pg24.jpg", "sp": 1.02, "c": 9.0, "s": 2.0, "ar": 1.0, "w2": 229.33333333333334, "h2": 229.33333333333334, "x2": 1064.0}, {"k": "sm", "x": 146.66666666666669, "y": 7288.884057971016, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg28.mp4", "img": "a/pg/pg28.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 146.66666666666669}, {"k": "sm", "x": 490.6666666666667, "y": 7691.384057971016, "w": 458.6666666666667, "h": 374.96000000000004, "free": 1, "vid": "v/pg/pg09.mp4", "img": "a/pg/pg09.jpg", "sp": 1.02, "c": 4.0, "s": 4.0, "ar": 1.2232, "w2": 458.6666666666667, "h2": 374.9727490734685, "x2": 490.6666666666667}, {"k": "sm", "x": 146.66666666666669, "y": 8146.344057971016, "w": 458.6666666666667, "h": 458.6666666666667, "free": 1, "vid": "v/pg/pg25.mp4", "img": "a/pg/pg25.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 4.0, "ar": 1.0, "w2": 458.6666666666667, "h2": 458.6666666666667, "x2": 146.66666666666669}, {"k": "sm", "x": 834.6666666666667, "y": 8685.010724637683, "w": 458.6666666666667, "h": 458.6666666666667, "free": 1, "vid": "v/pg/pg33.mp4", "img": "a/pg/pg33.jpg", "sp": 1.02, "c": 7.0, "s": 4.0, "ar": 1.0, "w2": 458.6666666666667, "h2": 458.6666666666667, "x2": 834.6666666666667}, {"k": "sm", "x": 548.0, "y": 9223.677391304349, "w": 344.0, "h": 344.0, "free": 1, "vid": "v/pg/pg27.mp4", "img": "a/pg/pg27.jpg", "sp": 0.98, "c": 4.5, "s": 3.0, "ar": 1.0, "w2": 344.0, "h2": 344.0, "x2": 548.0}, {"k": "sm", "x": 720.0, "y": 9647.677391304349, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg15.mp4", "img": "a/pg/pg15.jpg", "sp": 1.02, "c": 6.0, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 720.0}, {"k": "sm", "x": 146.66666666666669, "y": 10050.177391304349, "w": 229.33333333333334, "h": 229.33333333333334, "free": 1, "vid": "v/pg/pg04.mp4", "img": "a/pg/pg04.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 2.0, "ar": 1.0, "w2": 229.33333333333334, "h2": 229.33333333333334, "x2": 146.66666666666669}, {"k": "sm", "x": 433.33333333333337, "y": 10359.510724637683, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg03.mp4", "img": "a/pg/pg03.jpg", "sp": 1.02, "c": 3.5, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 433.33333333333337}, {"k": "sm", "x": 146.66666666666669, "y": 10762.010724637683, "w": 229.33333333333334, "h": 229.33333333333334, "free": 1, "vid": "v/pg/pg02.mp4", "img": "a/pg/pg02.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 2.0, "ar": 1.0, "w2": 229.33333333333334, "h2": 229.33333333333334, "x2": 146.66666666666669}, {"k": "sm", "x": 720.0, "y": 11071.344057971017, "w": 573.3333333333334, "h": 322.50000000000006, "free": 1, "vid": "v/pg/pg29.mp4", "img": "a/pg/pg29.jpg", "sp": 1.02, "c": 6.0, "s": 5.0, "ar": 1.7778, "w2": 573.3333333333334, "h2": 322.49596880039, "x2": 720.0}, {"k": "sm", "x": 548.0, "y": 11473.844057971017, "w": 344.0, "h": 387.98688524590165, "free": 1, "vid": "v/pg/pg18.mp4", "img": "a/pg/pg18.jpg", "sp": 0.98, "c": 4.5, "s": 3.0, "ar": 0.8866, "w2": 344.0, "h2": 387.999097676517, "x2": 548.0}, {"k": "sm", "x": 834.6666666666667, "y": 11941.830943216919, "w": 458.6666666666667, "h": 458.6666666666667, "free": 1, "vid": "v/pg/pg06.mp4", "img": "a/pg/pg06.jpg", "sp": 1.02, "c": 7.0, "s": 4.0, "ar": 1.0, "w2": 458.6666666666667, "h2": 458.6666666666667, "x2": 834.6666666666667}, {"k": "sm", "x": 146.66666666666669, "y": 12480.497609883585, "w": 344.0, "h": 344.0, "free": 1, "vid": "v/pg/pg14.mp4", "img": "a/pg/pg14.jpg", "sp": 0.98, "c": 1.0000000000000002, "s": 3.0, "ar": 1.0, "w2": 344.0, "h2": 344.0, "x2": 146.66666666666669}], "H": 13044.497609883585}}[ID];
const cap=t=>t.charAt(0)+t.slice(1).toLowerCase();
document.title=cap(w.name)+' — mishr';
const vt=$('#vt');vt.style.setProperty('--H',DATA.H);
let h='';DATA.T.forEach((d,i)=>{const pos=`--c:${d.c};--s:${d.s};--ar:${d.ar};--y:${d.y};--w:${d.w};--h:${d.h}`;
  let inner='',tag='div',attr='';
  if(d.recap)inner=`<div class="vrc" id="vrc"></div>`;
  else if(d.cvm)inner=`<div class="cvm" id="cvm"></div>`;
  else if(d.story)inner=`<div class="vst"><div class="bars">${'<i><b></b></i>'.repeat(8)}</div><div class="lot"></div></div>`;
  else if(d.onb)inner=`<div class="vst vob"></div>`;
  else if(d.vid)inner=`<video src="${d.vid}" poster="${d.img||''}" muted loop playsinline autoplay preload="metadata"></video>`;
  else if(d.lot)inner=`<div class="lot" data-lot="${d.lot}"></div>`;
  else if(d.img)inner=`<img src="${d.img}" alt="" loading="lazy">`;
  if(d.film){tag='a';attr=` href="${d.film}" data-film="${d.film}"${d.row?` data-row="${d.row}" data-idx="${d.idx}"`:''} aria-label="Play ${d.t||'film'}"`;if(d.k==='main')inner+=PLAY}
  h+=`<${tag} class="vtile ${d.k}${d.dark||d.lot?' dk':''}${d.recap?' clr':''}${d.cvm?' wht':''}" data-i="${i}"${d.b!=null?` data-b="${d.b}" data-dy="${d.dy}"`:''} data-sp="${d.sp||1}" style="${pos}"${attr}><div class="in">${inner}</div></${tag}>`;
  if(d.t)h+=`<div class="vcap${d.recap?' rcap':''}" data-i="${i}"${d.b!=null?` data-b="${d.b}" data-dy="${d.dy}" data-cap="1"`:''} data-sp="${d.sp||1}" style="--c:${d.c};--s:${d.s};--ar:${d.ar};--y:${d.y}"><span>${d.t}</span><span class="s">${d.d}</span>${d.act?`<a data-go="${i}">${d.act}</a>`:''}</div>`});
vt.innerHTML=h;
$('#vpin').innerHTML=`<span>${w.name}</span><span>${DATA.line}</span>`;
$('#vfb').innerHTML=`<a class="sbk" href="index.html" data-back="work">← All work</a><a href="${nx.id}.html"><span class="s">Next</span>${cap(nx.name)} →</a>`;
const vg=$('#vgrid');
/* each film group gets its own screen: the first main film sits centred between header and bar, the next group starts a good gap below */
const place=()=>{if(mob()){mlay();return}if(!DATA.G)return;const R=document.documentElement,u=R.clientWidth/1440,hc=vg.getBoundingClientRect().width/12,Z=vg.getBoundingClientRect().height;
  if(mob()){mlay();return}
  vt.classList.remove('mm');$$('.vt>.vtile.mhid').forEach(e=>e.classList.remove('mhid'));$$('.vt>.vtile,.vt>.vcap').forEach(e=>['left','top','width','height'].forEach(p=>e.style.removeProperty(p)));
  const mains=DATA.T.filter(d=>d.k==='main'&&d.b!=null);let T=0,end=0;
  DATA.G.forEach((g,b)=>{const m=mains.find(d=>d.b===b)||DATA.T.find(d=>d.b===b),mh=hc*m.s/m.ar;
    T=b===0?Math.max(-g[0]*u+16,(Z-mh)/2):DATA.tight?end+Math.max(Z*.16,96)-g[0]*u:DATA.one?end+Math.max(Z*.18,(Z-(g[1]-g[0])*u)/2)-g[0]*u:end+Math.max(Z*.45,160)-g[0]*u;
    $$(`[data-b="${b}"]`).forEach(e=>{const dy=+e.dataset.dy*u;e.style.top=(T+dy+(e.dataset.cap?mh:0))+'px';e._t=undefined});
    end=T+g[1]*u;if(DATA.one)end+=Math.max(0,(Z-(g[1]-g[0])*u)/2)});
  vt.style.height=(end+Z*.35)+'px'};

/* phones: two-column grid. Each film, then its own loops below it, loops alternating columns and staggered */
const mlay=()=>{vt.classList.add('mm');const W=vt.clientWidth,g=14,cw=(W-g)/2,big=ID==='dezerv',set=(e,l,t,w,h)=>{e.style.setProperty('left',l+'px','important');e.style.setProperty('top',t+'px','important');e.style.setProperty('width',w+'px','important');if(h!=null)e.style.setProperty('height',h+'px','important')};
  const tiles=[...vt.querySelectorAll(':scope>.vtile')];const grp=e=>e.dataset.b!=null&&e.dataset.b!==''?+e.dataset.b:0;
  const order=tiles.map((e,i)=>({e,i,b:grp(e),m:e.classList.contains('main')||e.classList.contains('clr')})).sort(ID==='runable'||ID==='olvy'?((a,b)=>(b.m-a.m)||a.b-b.b||a.i-b.i):((a,b)=>a.b-b.b||(b.m-a.m)||a.i-b.i));
  let y=0,col=0,prev=null;const colY=[0,0];mlay._pl=[];
  order.forEach((o,k)=>{const e=o.e,d=DATA.T[o.i],ar=+d.ar||1;
    if(o.m){let w=W,x=0,a2=ar;if(e.classList.contains('clr')){w=Math.min(W*.62,(innerHeight-280)*.53);x=(W-w)/2;a2=9/17.5}
      const h=w/a2,top=Math.max(colY[0],colY[1])+(k?44:0);set(e,x,top,w,h);let bot=top+h;
      const cap=vt.querySelector(`:scope>.vcap[data-i="${o.i}"]`);if(cap){set(cap,x,bot+12,w,null);bot+=12+cap.offsetHeight}
      const q=e.querySelector('.cv-q');if(q){bot+=20+q.offsetHeight;if(!q._ro){q._h=q.offsetHeight;q._ro=new ResizeObserver(()=>{if(Math.abs(q.offsetHeight-q._h)>2){q._h=q.offsetHeight;mob()&&mlay()}});q._ro.observe(q)}}
      colY[0]=colY[1]=bot+28;col=0;prev=null;return}
    if(ID==='runable'||ID==='olvy'){e.classList.add('mhid');e.querySelectorAll('video').forEach(v=>v.pause());return}
    const rnd=n=>{const v=Math.sin((o.i+1)*12.9898+n*78.233)*43758.5453;return v-Math.floor(v)};const pgd=ID==='play';
    let w=big?W*[.52,.6,.68,.76,.84][Math.floor(rnd(1)*5)]:cw;if(!big&&ar>2.2)w=W*.72;if(big&&ar>2.2)w=Math.max(w,W*.8);const h=w/ar,x=col===0?0:W-w;
    let top=colY[col];if(prev){top=Math.max(top,prev.t+prev.h*1.6+56+Math.round(rnd(2)*48))}
    if(pgd&&prev)top=prev.t+prev.h+64;
    if(w>cw+1)top=Math.max(top,colY[0],colY[1]);
    const gp=Math.max(40,h*.6);set(e,x,top,w,h);prev={t:top,h};if(pgd)mlay._pl.push(prev);colY[col]=top+h+gp;if(w>cw+1)colY[0]=colY[1]=Math.max(colY[col],top+h+gp);col=1-col});
  vt.style.setProperty('height',Math.max(colY[0],colY[1])+'px','important');$$('.vtile,.vcap').forEach(el=>el._t=undefined)};
const unit=()=>{const R=document.documentElement,r=vg.getBoundingClientRect();R.style.setProperty('--u',(R.clientWidth/1440)+'px');R.style.setProperty('--m0',r.left+'px');R.style.setProperty('--hc',(r.width/12)+'px');place()};unit();addEventListener('resize',unit);document.fonts&&document.fonts.ready.then(unit);addEventListener('load',unit);setTimeout(unit,1200);
/* film tiles open the full-screen player */
$$('a.vtile[data-film]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();playFilm(a.dataset.film,a)}));
$$('.vcap a[data-go]').forEach(a=>{const t=$(`.vtile[data-i="${a.dataset.go}"]`);a.addEventListener('click',e=>{e.preventDefault();t.click()});a.addEventListener('pointerenter',()=>t.classList.add('hv'));a.addEventListener('pointerleave',()=>t.classList.remove('hv'))});
/* lottie loops load as they come near */
const LO=window.lottie;const lotIO=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;
  if(e.isIntersecting){if(!el._a&&LO)el._a=LO.loadAnimation({container:el,renderer:'svg',loop:true,autoplay:true,path:el.dataset.lot,rendererSettings:{preserveAspectRatio:'xMidYMid meet'}});else el._a&&el._a.play()}
  else el._a&&el._a.pause()}),{rootMargin:'300px 0px'});
$$('.lot[data-lot]').forEach(el=>lotIO.observe(el));
/* Wealth Recap story: tap through 8 chapters */
$$('.vtile .vst:not(.vob)').forEach(st=>{const box=st.querySelector('.lot'),bars=st.querySelectorAll('.bars b');let i=-1,a=null,raf=0;
  const go=k=>{i=(k+8)%8;a&&a.destroy();cancelAnimationFrame(raf);bars.forEach((b,j)=>b.style.transform=`scaleX(${j<i?1:0})`);
    a=LO.loadAnimation({container:box,renderer:'svg',loop:false,autoplay:true,path:`l/dz/wr0${i+1}.json`,rendererSettings:{preserveAspectRatio:'xMidYMid slice'}});
    a.addEventListener('complete',()=>go(i+1));const tk=()=>{if(a&&a.totalFrames)bars[i].style.transform=`scaleX(${a.currentFrame/a.totalFrames})`;raf=requestAnimationFrame(tk)};tk()};
  st.closest('.vtile').addEventListener('click',e=>{const r=st.getBoundingClientRect();go(e.clientX<r.left+r.width*.3?i-1:i+1)});
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&i<0&&LO)go(0);else if(a)es[0].isIntersecting?a.play():a.pause()},{rootMargin:'200px 0px'});io.observe(st)});
/* onboarding: question 1 → 2 → 3 → building → processing → done */
$$('.vob').forEach(ob=>{const K=['q1','q2','q3','loader','processing'],SEG={q1:[0,60],q2:[0,90],q3:[0,90],loader:[0,31],processing:[0,330]},A={};let cur=null,started=false;
  const show=k=>{cur=k;K.forEach(x=>A[x].el.classList.toggle('cur',x===k));const a=A[k].a;a.goToAndStop(0,true);a.playSegments(SEG[k],true)};
  const start=()=>{started=true;let n=0;K.forEach(k=>{const el=document.createElement('div');el.className='lot';ob.appendChild(el);
    const a=LO.loadAnimation({container:el,renderer:'svg',loop:false,autoplay:false,path:`l/dz/onb-${k}.json`,rendererSettings:{preserveAspectRatio:'xMidYMid meet'}});A[k]={el,a};
    a.addEventListener('DOMLoaded',()=>{if(++n===K.length)show('q1')});a.addEventListener('complete',()=>{if(cur==='loader'&&k==='loader')show('processing')})})};
  const next=()=>{if(!cur)return;if(cur==='processing'){if(A.processing.a.isPaused)show('q1');return}if(cur==='loader')return;show(K[K.indexOf(cur)+1])};
  const tile=ob.closest('.vtile');tile.addEventListener('click',next);
  const c=$(`.vcap[data-i="${tile.dataset.i}"] a`);if(c)c.onclick=e=>{e.preventDefault();next()};
  new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started&&LO)start()},{rootMargin:'300px 0px'}).observe(ob)});
/* reveal + glide with subtle parallax */
const els=$$('.vtile,.vcap');let ready=false;
const t0=performance.now();let nOn=0;
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&ready){const el=e.target;if(performance.now()-t0<1500)el.style.transitionDelay=(nOn++*90)+'ms';else el.style.transitionDelay='';el.classList.add('on');setTimeout(()=>el.style.transitionDelay='',2600);rio.unobserve(el)}}),{rootMargin:'0px 0px -8% 0px'});
const reveal=()=>{ready=true;els.forEach(el=>{rio.unobserve(el);rio.observe(el)})};
let cy=scrollY,on=!RM;
const loop=()=>{cy+=(scrollY-cy)*.085;if(Math.abs(scrollY-cy)<.05)cy=scrollY;const lag=scrollY-cy,vh=innerHeight;
  const M=mob();if(on)els.forEach(el=>{const sp=+el.dataset.sp,sm=el.classList.contains('sm');if(M&&!sm){if(el.style.translate)el.style.removeProperty('translate');return}const top=el._t??(el._t=el.offsetTop+(el.offsetHeight/2));const c=top-scrollY-vh/2;
    const y=M?Math.max(-vh*.6,Math.min(vh*.6,c))*(1-sp)*.5:lag*(sm?.38:.22)+c*(1-sp)*1.05;el.style.setProperty('translate',`0 ${y.toFixed(1)}px`,M?'important':'')});
  requestAnimationFrame(loop)};
addEventListener('resize',()=>{on=!RM;els.forEach(el=>{el._t=undefined;el.style.removeProperty('translate')})});
requestAnimationFrame(loop);
/* way in: the blank grid is already there; details settle, then tiles glide in one after another */
$('#vin').remove();sessionStorage.removeItem('mishr-in');
setTimeout(()=>document.body.classList.add('in'),RM?0:120);setTimeout(reveal,RM?0:260);
addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.add('in');reveal()}});
const mark=v=>{try{sessionStorage.setItem('mishr-back',JSON.stringify({id:v}))}catch(_){}};
$$('[data-back]').forEach(a=>a.addEventListener('click',()=>mark(a.dataset.back==='top'?'reel':a.dataset.back)));
$$('.sbk').forEach(a=>a.addEventListener('click',()=>mark(ID)));
$('#menuBtn').onclick=()=>$('#ov').classList.add('open');$('#ovX').onclick=()=>$('#ov').classList.remove('open');
const tick=()=>{const c=$('#clock');if(c)c.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date())};tick();setInterval(tick,10000);
$$('.nav .row>*').forEach((e,i)=>e.style.setProperty('--i',i));$('#nav').className='nav lt';

const lb=$('#lb'),lbIn=$('#lbIn');
const ytId=u=>(u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)||[])[1];
let curYT='';
let LB={from:null,list:null,i:0},lbT=0;
const rc=el=>{const r=el.getBoundingClientRect();return `inset(${Math.max(0,r.top)}px ${Math.max(0,innerWidth-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left)}px)`};
const EZ='cubic-bezier(.7,0,.2,1)';
const tileImg=el=>el&&(el.tagName==='IMG'?el:el.querySelector('img'));
const ghost=(from,to,img,pos0,pos1,ms,done)=>{const g=document.createElement('img');g.src=img.currentSrc||img.src;g.alt='';
  g.style.cssText=`position:fixed;z-index:71;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;object-fit:cover;object-position:${pos0};pointer-events:none;will-change:left,top,width,height;margin:0;max-width:none`;
  document.body.appendChild(g);void g.offsetWidth;g.style.transition=['left','top','width','height','object-position'].map(p=>`${p} ${ms}ms ${EZ}`).join(',');
  Object.assign(g.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px',objectPosition:pos1});setTimeout(()=>{done&&done(g)},ms+20);return g};
const grow=el=>{clearTimeout(lbT);lbIn.style.opacity='';lbIn.style.transition='';lb.classList.add('open');const box=lbIn.firstElementChild,ti=tileImg(el);
  if(box&&ti&&!RM&&ti.complete&&ti.naturalWidth){const T=ti.getBoundingClientRect(),B=box.getBoundingClientRect();const ci=box.querySelector('.cov img');if(ci){ci.src=ti.currentSrc||ti.src;ci.onerror=null}
    box.style.opacity='0';void lb.offsetWidth;lb.classList.add('vis');
    ghost(T,B,ti,getComputedStyle(ti).objectPosition,'50% 50%',720,g=>{box.style.opacity='';requestAnimationFrame(()=>requestAnimationFrame(()=>g.remove()))})}
  else{lbIn.style.transition='none';lbIn.style.opacity='0';void lbIn.offsetWidth;lb.classList.add('vis');lbIn.style.transition='opacity .4s linear';lbIn.style.opacity='1'}
  $('#lbX').focus({preventScroll:true})};
let PL=null;
const posterOf=()=>{const el=LB.from;if(!el)return '';const i=el.tagName==='IMG'?el:el.querySelector('img');return i&&(i.currentSrc||i.src)||(el.dataset&&el.dataset.img)||''};
const fmtT=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
let ytReady=null;const ytApi=()=>ytReady||(ytReady=new Promise(r=>{if(window.YT&&YT.Player)return r();const p=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{p&&p();r()};const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';sc.onerror=()=>ytFallback();document.head.appendChild(sc)}));
const PIC={"PLAY": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5.5v13l10.5-6.5z\" fill=\"currentColor\" stroke=\"none\"/></svg>", "PAUSE": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5.5v13M16 5.5v13\" stroke-width=\"2.4\"/></svg>", "SON": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9.5h3.5L12 5.5v13l-4.5-4H4z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11\"/></svg>", "SOFF": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9.5h3.5L12 5.5v13l-4.5-4H4z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 9.5l5 5M21 9.5l-5 5\"/></svg>", "EXP": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/></svg>", "COL": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5\"/></svg>", "X": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\" stroke-width=\"1.7\"/></svg>"};
const mkPlayer=(poster,host)=>{host=host||lbIn;host.innerHTML=`<div class="pl pld"><div class="pf"></div><div class="cov">${poster?`<img src="${poster[0]}" alt=""${poster[1]?` onerror="this.onerror=null;this.src='${poster[1]}'"`:''}>`:''}</div><div class="scr"></div><div class="hit"></div><span class="big"></span><span class="spin"></span><div class="pbar mono"><button class="rot ic" aria-label="Full screen">${PIC.EXP}</button><button class="pp ic" aria-label="Play">${PIC.PLAY}</button><button class="snd ic" aria-label="Sound">${PIC.SON}</button><div class="tr"><i></i><b></b></div><span class="tm">0:00 / 0:00</span></div><button class="pcx ic" aria-label="Close">${PIC.X}</button></div>`;
  const el=host.firstChild,q=c=>el.querySelector(c),pp=q('.pp'),tr=q('.tr'),fill=q('.tr i'),dot=q('.tr b'),tm=q('.tm');
  const P={el,a:null,tick:0,idle:0,drag:false,dead:false};
  const ui=()=>{if(!P.a||P.dead)return;const d=P.a.dur()||0,t=P.a.time()||0,pc=d?Math.min(100,t/d*100):0;fill.style.width=pc+'%';dot.style.left=pc+'%';tm.textContent=`${fmtT(t)} / ${fmtT(d)}`;if(P.sndUI)P.sndUI()};
  const state=on=>{el.classList.toggle('on',on);pp.innerHTML=on?PIC.PAUSE:PIC.PLAY;pp.setAttribute('aria-label',on?'Pause':'Play');wake()};
  const sndUI=()=>{const m=P.a&&P.a.muted&&P.a.muted();q('.snd').innerHTML=m?PIC.SOFF:PIC.SON};P.sndUI=sndUI;
  const wake=()=>{el.classList.remove('idle');clearTimeout(P.idle);if(el.classList.contains('on'))P.idle=setTimeout(()=>el.classList.add('idle'),2200)};
  const toggle=()=>{if(!P.a)return;P.a.playing()?P.a.pause():P.a.play()};
  q('.hit').onclick=e=>{e.stopPropagation();toggle()};q('.snd').onclick=e=>{e.stopPropagation();e.preventDefault();if(!P.a)return;if(P.a.muted&&P.a.muted()){P.a.unmute();el.classList.remove('muted')}else if(P.a.mute){P.a.mute()}sndUI()};pp.onclick=e=>{e.stopPropagation();toggle()};
  el.addEventListener('mousemove',wake);el.addEventListener('touchstart',wake,{passive:true});
  const seekAt=(x,y)=>{const r=tr.getBoundingClientRect(),rot=r.height>r.width,f=Math.min(1,Math.max(0,rot?((y-r.top)/r.height):((x-r.left)/r.width)));const d=P.a&&P.a.dur();if(d){P.a.seek(f*d);fill.style.width=dot.style.left=f*100+'%'}};
  tr.addEventListener('pointerdown',e=>{e.stopPropagation();P.drag=true;tr.classList.add('dr');tr.setPointerCapture(e.pointerId);seekAt(e.clientX,e.clientY)});
  tr.addEventListener('pointermove',e=>{if(P.drag)seekAt(e.clientX,e.clientY)});
  const up=e=>{if(!P.drag)return;P.drag=false;tr.classList.remove('dr')};tr.addEventListener('pointerup',up);tr.addEventListener('pointercancel',up);
  tr.onclick=e=>e.stopPropagation();
  const fit=()=>{const pf=q('.pf');if(!el.classList.contains('yt')||!pf)return;const W=el.clientWidth,H=el.clientHeight;if(!W)return;const w=Math.min(W,H*16/9),h=w*9/16;Object.assign(pf.style,{left:(W-w)/2+'px',width:w+'px',top:((H-h)/2-160)+'px',height:(h+320)+'px',right:'auto',bottom:'auto'})};P.fit=fit;
  P.ro=new ResizeObserver(fit);P.ro.observe(el);
  P.tick=setInterval(ui,200);P.state=state;P.ui=ui;P.toggle=toggle;
  P.kill=()=>{P.dead=true;try{P.ro.disconnect()}catch(e){}clearInterval(P.tick);clearTimeout(P.idle);try{P.a&&P.a.destroy&&P.a.destroy()}catch(e){}};
  return P};
const load=(u,host)=>{curYT='';if(TILE&&TILE.host!==host){const t=TILE;TILE=null;if(PL===t.P){PL=null;t.P.kill()}t.host.remove();t.el.classList.remove('playing')}if(PL){const old=PL;PL=null;old.kill();if(old.inl)old.inl()}
  if(/\.mp4$/i.test(u)){const P=PL=mkPlayer(posterOf()?[posterOf()]:'',host);P.el.classList.add('mp');P.el.querySelector('.pf').outerHTML=`<video src="${u}" playsinline preload="auto"></video>`;const v=P.el.querySelector('video');
    P.a={unmute:()=>{v.muted=false},mute:()=>{v.muted=true},muted:()=>v.muted,play:()=>v.play().catch(()=>{v.muted=true;P.el.classList.add('muted');v.play().catch(()=>{})}),pause:()=>v.pause(),seek:t=>{v.currentTime=t},time:()=>v.currentTime,dur:()=>v.duration,playing:()=>!v.paused&&!v.ended};
    v.onplaying=()=>{P.el.classList.remove('pld');P.el.classList.add('live');P.state(true)};v.onpause=()=>P.state(false);v.onwaiting=()=>P.el.classList.add('pld');v.oncanplay=()=>P.el.classList.remove('pld');v.onended=()=>{P.state(false);v.currentTime=0};
    P.a.play();return}
  const id=ytId(u);if(!id)return;curYT=u;const P=PL=mkPlayer([posterOf()||`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,`https://i.ytimg.com/vi/${id}/hqdefault.jpg`],host);P.el.classList.add('yt');P.fit();
  const goLive=()=>{if(PL!==P||P.el.classList.contains('live'))return;const chk=()=>{if(PL!==P)return;let t=0;try{t=P.a.time()}catch(e){}if(t>0.35){P.el.classList.remove('pld');P.el.classList.add('live')}else setTimeout(chk,80)};chk()};
  ytApi().then(()=>{if(PL!==P)return;const host=document.createElement('div');P.el.querySelector('.pf').appendChild(host);
    const y=new YT.Player(host,{host:'https://www.youtube-nocookie.com',videoId:id,width:'100%',height:'100%',playerVars:{autoplay:1,controls:0,disablekb:1,fs:0,iv_load_policy:3,modestbranding:1,playsinline:1,rel:0,cc_load_policy:0,showinfo:0,origin:location.origin},
      events:{onReady:e=>{if(PL!==P)return;P.a={play:()=>y.playVideo(),pause:()=>y.pauseVideo(),seek:t=>y.seekTo(t,true),time:()=>y.getCurrentTime(),dur:()=>y.getDuration(),playing:()=>y.getPlayerState()===1,destroy:()=>y.destroy(),unmute:()=>{y.unMute();y.setVolume(100)},mute:()=>{y.mute()},muted:()=>y.isMuted()};P.ui();e.target.unMute();e.target.playVideo();setTimeout(()=>{if(PL===P&&y.getPlayerState()!==1){y.mute();P.el.classList.add('muted');y.playVideo()}},1400);setTimeout(()=>{if(PL===P&&y.getPlayerState()!==1&&!P.el.classList.contains('live')){P.el.classList.remove('pld');P.state(false)}},4500)},
        onStateChange:e=>{if(PL!==P)return;const st=e.data;if(st===1){P.state(true);goLive()}else if(st===3){if(!P.el.classList.contains('live'))P.el.classList.add('pld')}else if(st===2){P.state(false)}else if(st===0){P.state(false);P.el.classList.remove('live');y.seekTo(0,true);y.pauseVideo()}}}})})};
const meta=()=>{const L=LB.list;lb.classList.toggle('list',!!L);if(!L)return;const it=L.items[LB.i];$('#lbC').textContent=L.name;$('#lbT').textContent=it.t;$('#lbN').textContent=`${LB.i+1} / ${L.items.length}`};
const open=(src,vid,el)=>{LB={from:el||null,list:null,i:0};meta();if(vid)load(vid);else{curYT='';lbIn.innerHTML=`<img src="${src}" alt="">`}grow(el)};
const MOB=matchMedia('(max-width:760px)');const RM_FORCE_LB=false;
const fsOn=on=>{if(!PL||!PL.isInl)return;PL.host.classList.toggle('fs',on);PL.el.classList.toggle('fs',on);document.documentElement.classList.toggle('plfs',on);if(!on)PL.place();setTimeout(()=>{PL&&PL.fit&&PL.fit()},60)};
const ORI=matchMedia('(orientation:landscape)');ORI.addEventListener&&ORI.addEventListener('change',()=>{if(PL&&PL.isInl)fsOn(ORI.matches&&matchMedia('(pointer:coarse)').matches)});
const playInline=(u,el)=>{const host=document.createElement('div');host.className='mpl';document.body.appendChild(host);
  const place=()=>{if(host.classList.contains('fs'))return;const r=el.getBoundingClientRect();Object.assign(host.style,{left:r.left+scrollX+'px',top:r.top+scrollY+'px',width:r.width+'px',height:r.height+'px'})};place();
  host.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()});
  LB={from:el,list:null,i:0};load(u,host);const P=PL;if(!P)return;P.isInl=true;P.host=host;P.place=place;P.el.classList.add('inl');
  const pt=setInterval(place,400);addEventListener('resize',place);
  P.inl=()=>{fsOn(false);clearInterval(pt);removeEventListener('resize',place);host.remove()};
  P.el.querySelector('.pcx').onclick=e=>{e.stopPropagation();e.preventDefault();if(PL===P){PL=null;P.kill();P.inl()}};
  P.el.querySelector('.rot').onclick=e=>{e.stopPropagation();e.preventDefault();const on=!host.classList.contains('fs');fsOn(on);if(on){try{const r=host.requestFullscreen||host.webkitRequestFullscreen;if(r){const pr=r.call(host);pr&&pr.then&&pr.then(()=>{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}).catch(()=>{})}}catch(err){}}else{try{document.fullscreenElement&&document.exitFullscreen()}catch(err){}}};
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&PL===P&&host.classList.contains('fs')&&!ORI.matches)fsOn(false)});
  const io=new IntersectionObserver(es=>{es.forEach(x=>{if(!x.isIntersecting&&PL===P&&!host.classList.contains('fs')){try{P.a&&P.a.pause()}catch(e){}}})},{threshold:0.15});io.observe(el);
  const k=P.kill;P.kill=()=>{io.disconnect();k()};
  if(ORI.matches&&matchMedia('(pointer:coarse)').matches)fsOn(true)};
let TILE=null;
const stopTile=()=>{if(!TILE)return;const {el,host,P}=TILE;try{P.exitFs&&P.exitFs()}catch(e){}TILE=null;try{if(document.fullscreenElement===host)document.exitFullscreen()}catch(e){}if(PL===P){PL=null;P.kill()}host.remove();el.classList.remove('playing')};
const FS_OK=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
const playTile=(u,el)=>{if(TILE&&TILE.el===el)return;stopTile();if(PL&&!PL.isInl){}
  if(getComputedStyle(el).position==='static')el.style.position='relative';
  const ti0=tileImg(el),cs0=ti0?(({transform,filter,objectPosition})=>({transform,filter,objectPosition}))(getComputedStyle(ti0)):null;
  const host=document.createElement('div');host.className='mpl int';el.appendChild(host);el.classList.add('playing');
  host.addEventListener('click',e=>e.preventDefault(),true);host.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()});
  LB={from:el,list:null,i:0};load(u,host);const P=PL;if(!P)return;P.el.classList.add('inl');TILE={el,host,P};const noScr=n=>{n.addEventListener('scroll',()=>{if(n.scrollTop||n.scrollLeft){n.scrollTop=0;n.scrollLeft=0}})};[el,host,P.el].forEach(noScr);
  (()=>{const ti=ti0,ci=P.el.querySelector('.cov img');if(!ti||!ci||!cs0)return;const cs=cs0;ci.src=ti.currentSrc||ti.src;ci.onerror=null;
    const W=host.clientWidth,H=host.clientHeight,nw=ti.naturalWidth||W,nh=ti.naturalHeight||H;const k=Math.max(W/nw,H/nh)/Math.min(W/nw,H/nh);
    const tm=cs.transform&&cs.transform!=='none'?cs.transform+' ':'';
    Object.assign(ci.style,{objectFit:'contain',objectPosition:'50% 50%',transformOrigin:cs.objectPosition||'50% 50%',transition:'none',transform:`${tm}scale(${k})`,filter:cs.filter&&cs.filter!=='none'?cs.filter:'none'});
    P.el.classList.add('ho');void ci.offsetWidth;
    requestAnimationFrame(()=>{ci.style.transition='transform .65s cubic-bezier(.65,0,.35,1),filter .45s linear';ci.style.transform='scale(1)';ci.style.filter='none';setTimeout(()=>P.el.classList.remove('ho'),650)})})();
  const fb=P.el.querySelector('.rot');
  const anc=[];const pseudo=on=>{host.classList.toggle('fsx',on);document.documentElement.classList.toggle('plfs',on);
    if(on){let n=host.parentElement;while(n&&n!==document.documentElement){anc.push([n,n.style.cssText]);n.style.setProperty('transform','none','important');n.style.setProperty('filter','none','important');n.style.setProperty('clip-path','none','important');n.style.setProperty('will-change','auto','important');n.style.setProperty('perspective','none','important');n.style.setProperty('contain','none','important');n.style.setProperty('backdrop-filter','none','important');n.style.setProperty('translate','none','important');n.style.setProperty('scale','none','important');n.style.setProperty('rotate','none','important');n.style.setProperty('z-index','2147483000','important');n.style.setProperty('overflow','visible','important');if(getComputedStyle(n).position==='static')n.style.setProperty('position','relative','important');n=n.parentElement}}
    else{anc.splice(0).forEach(([n,css])=>n.style.cssText=css)}
    fsIcon();setTimeout(()=>P.fit&&P.fit(),60)};
  const isFs=()=>!!(document.fullscreenElement===host||document.webkitFullscreenElement===host||host.classList.contains('fsx'));
  const fsIcon=()=>{const f=isFs();fb.innerHTML=f?PIC.COL:PIC.EXP;fb.setAttribute('aria-label',f?'Exit full screen':'Full screen')};P.fsIcon=fsIcon;
  const onFs=()=>{if(!(document.fullscreenElement||document.webkitFullscreenElement)){try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}}if(TILE&&TILE.P===P){fsIcon();setTimeout(()=>P.fit&&P.fit(),80)}};document.addEventListener('fullscreenchange',onFs);document.addEventListener('webkitfullscreenchange',onFs);
  fb.onclick=e=>{e.stopPropagation();e.preventDefault();const d=document;
    if(host.classList.contains('fsx')){pseudo(false);return}
    if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
    const r=FS_OK&&(host.requestFullscreen||host.webkitRequestFullscreen);
    if(r){try{const pr=r.call(host);if(pr&&pr.then)pr.then(()=>{if(matchMedia('(pointer:coarse)').matches&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}).catch(()=>pseudo(true))}catch(err){pseudo(true)}}else pseudo(true)};
  P.exitFs=()=>{if(host.classList.contains('fsx'))pseudo(false)};
  P.el.querySelector('.pcx').onclick=e=>{e.stopPropagation();e.preventDefault();if(isFs()){if(host.classList.contains('fsx'))pseudo(false);else{const d=document;(d.exitFullscreen||d.webkitExitFullscreen).call(d)}return}stopTile()};
  const io=new IntersectionObserver(es=>{es.forEach(x=>{if(!x.isIntersecting&&TILE&&TILE.P===P&&!document.fullscreenElement){try{P.a&&P.a.pause()}catch(e){}}})},{threshold:0.2});io.observe(el);
  const k=P.kill;P.kill=()=>{io.disconnect();k()}};
const playFilm=(u,el)=>{if(el){playTile(u,el);return}const rid=el&&el.dataset.row;let list=null,i=0;
  if(el&&el.dataset.feat!==undefined){const its=feats.map((f,k)=>({t:f.t,u:f.u,k,sel:`.ft[data-feat="${k}"]`})).filter(x=>x.u);list={name:'Featured',items:its};i=its.findIndex(x=>x.k===+el.dataset.feat)}
  if(rid){const w=works.find(x=>x.id===rid);const its=w.items.map((it,k)=>({t:it[1],u:it[2],k})).filter(x=>x.u);list={name:w.name.charAt(0)+w.name.slice(1).toLowerCase(),items:its,row:rid};i=its.findIndex(x=>x.k===+el.dataset.idx)}
  LB={from:el||null,list,i:Math.max(0,i)};meta();load(u);grow(el)};
const step=d=>{const L=LB.list;if(!L)return;LB.i=(LB.i+d+L.items.length)%L.items.length;const it=L.items[LB.i];LB.from=$(it.sel||`#${L.row} [data-idx="${it.k}"]`);meta();load(it.u)};
$('#lbP').onclick=()=>step(-1);$('#lbNx').onclick=()=>step(1);
const ytFallback=()=>{if(curYT&&lb.classList.contains('open'))lbIn.innerHTML=`<div class="lbf mono"><span>This preview can’t embed YouTube — it will play here on mishr.space.</span><a href="${curYT}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div>`};
document.addEventListener('securitypolicyviolation',e=>{if(/youtube/.test(e.blockedURI||''))ytFallback()});
document.addEventListener('click',e=>{let a=e.target.closest('[data-film]');if(!a)return;e.preventDefault();if(a.classList.contains('fgo'))a=a.closest('.frow').querySelector('.ft');playFilm(a.dataset.film,a)});
const close=()=>{if(!lb.classList.contains('open'))return;clearTimeout(lbT);curYT='';if(PL){try{PL.a&&PL.a.pause()}catch(e){}}const v=lbIn.querySelector('video');if(v)v.pause();
  const el=LB.from,ti=tileImg(el),box=lbIn.firstElementChild,r=ti&&ti.getBoundingClientRect();const vis=r&&r.bottom>0&&r.top<innerHeight&&!RM&&box&&ti.naturalWidth;
  lb.classList.remove('vis');let ms=320;
  const fin=()=>{lb.classList.remove('open','list');if(PL){PL.kill();PL=null}lbIn.innerHTML='';lbIn.style.opacity='';lbIn.style.transition=''};
  if(vis){const B=box.getBoundingClientRect();lbIn.style.transition='none';lbIn.style.opacity='0';ms=640;ghost(B,r,ti,'50% 50%',getComputedStyle(ti).objectPosition,620,g=>{g.remove()})}
  else{lbIn.style.transition='opacity .3s linear';lbIn.style.opacity='0'}
  lbT=setTimeout(fin,ms)};
$('#lbX').onclick=close;lb.onclick=e=>{if(e.target===lb||e.target===lbIn)close()};
let sx=0,sy=0;lb.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});lb.addEventListener('touchend',e=>{if(!lb.classList.contains('list'))return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5&&!e.target.closest('video'))close()},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape'&&TILE&&TILE.P.exitFs)TILE.P.exitFs();if(e.key===' '&&PL&&lb.classList.contains('open')){e.preventDefault();PL.toggle()}if(e.key==='Escape'){close();($('#ov')&&$('#ov').classList.remove('open'))}if(lb.classList.contains('list')&&lb.classList.contains('open')){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}});


/* ---- touch: auto hover ---- */
(()=>{if(!matchMedia('(hover:none)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  // mirror every :hover style as .hv so touch screens can show it
  const dup=list=>{for(let i=list.cssRules.length-1;i>=0;i--){const r=list.cssRules[i];
    if(r.cssRules&&!r.selectorText){try{dup(r)}catch(_){};continue}
    if(r.selectorText&&r.selectorText.includes(':hover')){const sel=r.selectorText.split(',').filter(x=>x.includes(':hover')).map(x=>x.replace(/:hover/g,'.hv')).join(',');try{list.insertRule(`${sel}{${r.style.cssText}}`,list.cssRules.length)}catch(_){}}}};
  [...document.styleSheets].forEach(sh=>{try{dup(sh)}catch(_){}});
  const SEL='.frow,.fti,.wk .wh,.open .mline,.stc,.abl,.stamp2,.mlt,.mdk,.awr,.tl2,.sf,.film,.tl.v';
  const vis=new Set(),io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target)),{threshold:.6});
  const watch=()=>document.querySelectorAll(SEL).forEach(el=>{if(!el.dataset.ah){el.dataset.ah=1;io.observe(el)}});watch();setTimeout(watch,2500);
  const on=(el,v)=>{el.classList.toggle('hv',v);if(el.classList.contains('frow'))el.classList.toggle('hov',v);el.dispatchEvent(new PointerEvent(v?'pointerenter':'pointerleave',{pointerType:'touch'}))};
  setInterval(()=>{if(document.hidden||document.querySelector('.lb.open,.ov.open'))return;
    [...vis].sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top||a.getBoundingClientRect().left-b.getBoundingClientRect().left)
      .forEach((el,i)=>setTimeout(()=>{on(el,true);setTimeout(()=>on(el,false),1500)},i*160))},6000)})();

/* ---- cursor: the diamond, snapping through its colours ---- */
(()=>{return;/* diamond cursor disabled: default cursor */window.__dcur=1;const d=document.createElement('div');d.className='dcur';d.innerHTML='<i></i>';document.body.appendChild(d);document.documentElement.classList.add('dc');
  const sel='a,button,[role=button],.vtile,.wh,.ft,.tl,.tl2,input,label,summary';
  addEventListener('pointermove',e=>{d.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;d.classList.add('on');const h=e.target.closest&&e.target.closest(sel);d.style.setProperty('--ds',h?1.9:1)},{passive:true});
  document.addEventListener('pointerleave',()=>d.classList.remove('on'));addEventListener('blur',()=>d.classList.remove('on'));
  addEventListener('pointerdown',()=>d.style.setProperty('--ds',.7));addEventListener('pointerup',e=>{const h=e.target.closest&&e.target.closest(sel);d.style.setProperty('--ds',h?1.9:1)})})();

/* ---- iOS autoplay guard: loop clips must always run (Low Power Mode / Chrome on iOS) ---- */
(()=>{const loops=()=>[...document.querySelectorAll('video')].filter(v=>v.loop&&!v.closest('.mpl')&&v.id!=='rv');
  const prep=v=>{if(v.__ap)return;v.__ap=1;v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.playsInline=true;v.disablePictureInPicture=true;v.removeAttribute('controls')};
  const inView=v=>{const r=v.getBoundingClientRect();return r.bottom>-200&&r.top<innerHeight+200&&r.width>0};
  const kick=()=>loops().forEach(v=>{prep(v);if(v.paused&&inView(v)&&(v.src||v.currentSrc||v.querySelector('source'))){const p=v.play();p&&p.catch&&p.catch(()=>{})}});
  const scan=()=>loops().forEach(prep);scan();
  new MutationObserver(()=>scan()).observe(document.documentElement,{childList:true,subtree:true});
  ['touchend','touchstart','click','pointerup','keydown'].forEach(t=>addEventListener(t,kick,{passive:true,capture:true}));
  let st=0;addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(kick,120)},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(kick,200)});
  addEventListener('pageshow',()=>setTimeout(kick,200));setTimeout(kick,600);setTimeout(kick,2000)})();

/* ---- silk pearl (work pages): white silk + soft fog, no grain; a soft pearl tint flows with the cursor, no ripples ---- */
(()=>{if(!document.body.classList.contains('v2'))return;
  const FS=`precision highp float;
uniform vec2 R;uniform float T;uniform vec2 M;uniform vec2 V;uniform float A;uniform vec2 E;uniform vec3 C[6];uniform vec4 TR[16];
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ar;
vec2 pt(int i,float t){float f=float(i);vec2 b=vec2(fract(.17+f*.29)*1.1-.05,fract(.61+f*.47)*1.1-.05);return b+.12*vec2(sin(t*(.16+f*.035)+f*1.7),cos(t*(.13+f*.04)+f*2.3));}
vec3 mesh(vec2 q){vec3 acc=vec3(0.);float ws=0.;
  for(int i=0;i<6;i++){vec2 c=pt(i,T);c+=(M-c)*.18*A*exp(-length((M-c)*vec2(ar,1.))*2.4);vec2 e=(q-c)*vec2(ar,1.);float w=1./pow(dot(e,e)+.03,1.5);acc+=C[i]*w;ws+=w;}
  return acc/ws;}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*vn(p);p=m*p;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/R;ar=R.x/R.y;vec2 q=uv;
  q+=.035*vec2(sin(q.y*3.6+T*.28),cos(q.x*3.1+T*.24));
  vec2 d=(q-M)*vec2(ar,1.);float md=length(d);
  q-=normalize(d+1e-4)*A*.035*exp(-md*md*6.)/vec2(ar,1.);
  q-=V*.25*exp(-md*md*4.);
  vec3 bb=mesh(q);float ee=.0045;float h0=lum(bb),hx=lum(mesh(q+vec2(ee,0.))),hy=lum(mesh(q+vec2(0.,ee)));
  vec3 n=normalize(vec3((h0-hx)*95.,(h0-hy)*95.,1.));vec3 Ld=normalize(vec3(-.35,.55,.75));
  float df=dot(n,Ld)*.5+.5;float sp=pow(max(dot(reflect(-Ld,n),vec3(0,0,1)),0.),14.);
  vec3 col=mix(bb,bb*(.84+.24*df)+sp*.06,.3);
  // pearl smoke: a soft, liquid wisp that trails the cursor's path, spreading and dissolving like smoke as it fades
  vec2 pa=uv*vec2(ar,1.);float rib=0.,ph=0.,wsum=0.;
  vec2 nz=vec2(fb(pa*5.+vec2(T*.35,0.)),fb(pa*5.+vec2(3.1,-T*.3)))-.5;
  for(int i=0;i<15;i++){vec4 a=TR[i],b=TR[i+1];if(a.z<=0.||b.z<=0.)continue;
    vec2 A2=a.xy*vec2(ar,1.),B2=b.xy*vec2(ar,1.);vec2 ab=B2-A2;float L2=max(dot(ab,ab),1e-6);
    float fw=a.z;vec2 pw=pa+nz*(.02+.07*(1.-fw));              // older smoke is stirred more
    float t=clamp(dot(pw-A2,ab)/L2,0.,1.);float dd=length(pw-(A2+ab*t));fw=mix(a.z,b.z,t);
    float wd=.022+.06*(1.-fw);                                  // and spreads wider as it dissolves
    float s=exp(-pow(dd/wd,2.))*pow(fw,.7);
    rib+=s*(1.-rib);ph+=s*((float(i)+t)*.07+dd/wd*.12);wsum+=s;}
  ph/=max(wsum,1e-4);rib=clamp(rib,0.,1.);
  float fph=ph-T*.1+h0*2.+.25*nz.x;vec3 film=.5+.5*cos(6.2832*(fph+vec3(0.,.33,.67)));film=mix(vec3(lum(film)),film,.8);film.g=mix(film.g,(film.r+film.b)*.5,.45);
  col+=(film-.5)*.32*rib+.04*rib;
  // melt back into flat bone under the header and the bottom bar
  vec3 bone=vec3(250.,250.,248.)/255.;
  float y=gl_FragCoord.y;float k=smoothstep(E.y,E.y+80.,y)*(1.-smoothstep(R.y-E.x-80.,R.y-E.x,y));
  col=mix(bone,col,k);
  col+=(h(gl_FragCoord.xy+fract(T))-.5)/255.;   // dither only, against banding: no visible grain
  gl_FragColor=vec4(col,1.);}`;
  const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const cv=document.createElement('canvas');cv.className='fog';cv.setAttribute('aria-hidden','true');
  const gl=cv.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!gl)return;
  const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
  document.body.prepend(cv);document.documentElement.classList.add('fogon');
  gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  const U=k=>gl.getUniformLocation(pr,k),uR=U('R'),uT=U('T'),uM=U('M'),uV=U('V'),uA=U('A'),uE=U('E');
  gl.uniform3fv(U('C[0]'),new Float32Array(['#FAFAF8','#FFFFFF','#EDEDEB','#E1E1DE','#FCFCFB','#D9D9D6'].flatMap(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255))));
  const coarse=matchMedia('(pointer:coarse)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const Q=coarse?.5:.66;let W=0,H=0;
  const size=()=>{W=Math.max(2,Math.round(innerWidth*Q));H=Math.max(2,Math.round(innerHeight*Q));cv.width=W;cv.height=H;gl.viewport(0,0,W,H)};size();addEventListener('resize',size);
  const edges=()=>{const nv=document.getElementById('nav'),vb=document.querySelector('.vbar');return [(nv?nv.getBoundingClientRect().bottom:0)*Q,(vb?innerHeight-vb.getBoundingClientRect().top:0)*Q]};
  let tx=.5,ty=.5,mx=.5,my=.5,vx=0,vy=0,act=0,actT=0;const t0=performance.now();const now=()=>(performance.now()-t0)/1000;
  let lastMv=0;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight;actT=1;lastMv=performance.now()},{passive:true});
  document.addEventListener('pointerleave',()=>{actT=0});addEventListener('blur',()=>{actT=0});
  const uTR=U('TR[0]');const TRL=[];const TR=new Float32Array(64);const LIFE=1.3;
  let rx=.5,ry=.5;const trail=t=>{rx+=(tx-rx)*.35;ry+=(ty-ry)*.35;const lp=TRL[0];if(actT>.5&&(!lp||Math.hypot((rx-lp.x)*innerWidth,(ry-lp.y)*innerHeight)>7))TRL.unshift({x:rx,y:ry,t});
    while(TRL.length&&(TRL.length>16||t-TRL[TRL.length-1].t>LIFE))TRL.pop();TR.fill(0);
    TRL.forEach((p,i)=>{const f=Math.max(0,1-(t-p.t)/LIFE);TR.set([p.x,p.y,f*(1-i/24),0],i*4)})};
  let raf=0,last=0;
  const frame=ts=>{raf=requestAnimationFrame(frame);if(coarse&&ts-last<30)return;last=ts;
    const px=mx,py=my;mx+=(tx-mx)*.07;my+=(ty-my)*.07;vx+=((mx-px)*9-vx)*.12;vy+=((my-py)*9-vy)*.12;if(performance.now()-lastMv>140)actT=0;act+=(actT-act)*.035;
    const e=edges();gl.uniform2f(uR,W,H);gl.uniform1f(uT,still?8:now());gl.uniform2f(uM,mx,my);gl.uniform2f(uV,vx,vy);gl.uniform1f(uA,act);gl.uniform2f(uE,e[0],e[1]);trail(now());gl.uniform4fv(uTR,TR);
    gl.drawArrays(gl.TRIANGLES,0,3)};
  if(still){requestAnimationFrame(t=>{frame(t);cancelAnimationFrame(raf)});return}
  raf=requestAnimationFrame(frame);
  document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden)raf=requestAnimationFrame(frame)});
})();
