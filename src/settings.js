const VERSION='1.3.0'
// Her satır 10 bölümlük bir etap. Yer çekimi oyun birimi/sn².
const environments=[
{"name": "Park", "sky": "#a3dce9", "ground": "#689969", "gravity": 570, "windScale": 1},
{"name": "Çöl", "sky": "#f3cda5", "ground": "#c49456", "gravity": 570, "windScale": 1},
{"name": "Sahil", "sky": "#89d6ef", "ground": "#dab979", "gravity": 570, "windScale": 1},
{"name": "Çatı", "sky": "#a9c4e2", "ground": "#617a8f", "gravity": 570, "windScale": 1},
{"name": "Dağ", "sky": "#b7d4ee", "ground": "#819fa6", "gravity": 570, "windScale": 1},
{"name": "Depo", "sky": "#c9bbc1", "ground": "#77777c", "gravity": 570, "windScale": 1},
{"name": "Su tesisi", "sky": "#b2dbdf", "ground": "#718f99", "gravity": 570, "windScale": 1},
{"name": "Gece şehri", "sky": "#283e68", "ground": "#405275", "gravity": 570, "windScale": 1}
]

environments.push(
 {name:'Ay',sky:'#080e28',ground:'#747c95',gravity:94,windScale:0},
 {name:'Mars',sky:'#8f4955',ground:'#a3412c',gravity:216,windScale:1},
 {name:'ISS',sky:'#030a20',ground:'#435273',gravity:0,windScale:0})

environments.push({name:'Fizik parkuru',sky:'#80c9e5',ground:'#4f8778',gravity:570,windScale:1})