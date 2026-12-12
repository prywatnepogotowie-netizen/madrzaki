P=/home/claude/numsrc/foto.py
F=/home/claude/gh-madrzaki/gry/numerki-foto; S=/home/claude/gh-madrzaki/gry/numerki-swieta
run(){ for L in 1 2; do LV=$L python3 $P "$@" >/dev/null || echo FAIL "$@"; done; }
cd /home/claude/numfoto
run $F tygrys.jpg "Tygrys w śniegu" 26 & run $F fox.jpg "Lis" 24 0 .5 & wait
run $F pingwiny.jpg "Pingwiny" 20 & run $F sowa.jpg "Sowa śnieżna" 22 & wait
run $F kot.jpg "Kot" 24 & run $F papuga.jpg "Papuga" 26 .3 & wait
run $F wiewiorka.jpg "Wiewiórka" 22 .8 & run $F motyl.jpg "Motyl" 24 .3 & wait
run $F mis.jpg "Niedźwiadek w rzece" 24 & run $F gory.jpg "Góry o zachodzie" 22 & wait
cd sw
run $S reindeer-4213845.jpg "Renifer" 22 .6 & run $S christmas-4715520.jpg "Bombki na choince" 24 & wait
run $S advent-4656919.jpg "Świeca adwentowa" 24 & run $S bullfinch-7022692.jpg "Gil zimą" 22 .3 & wait
run $S snowman-6981771.jpg "Bałwanki" 20 & run $S christmas-993287.jpg "Wesoły renifer" 22 & wait
run $S christmas-tree-5878706.jpg "Mikołaj na choince" 24 & run $S gingerbread-7666269.jpg "Pierniczki" 18 & wait
run $S house-2151102.jpg "Chatka w śniegu" 24 & run $S santa-hat-4704748.jpg "Czapka Mikołaja" 20 .4 & wait
