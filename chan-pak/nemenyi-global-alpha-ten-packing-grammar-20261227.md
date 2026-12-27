# Transfer 636 — S66: the alpha1=10 forcing statement becomes an all-order classification

[Archive](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) observed alpha1=10 often forces alpha2=2 through small n. It is not an equality at arbitrary n (ten ordinally joined triangles give 45 disjoint pairs), but the lower bound is true, with a full finite grammar.

Use Moon's vertex-pancyclic theorem for strong tournaments ([Bang-Jensen and Gutin, Theorem 1.5.1](https://www.math.ucdavis.edu/~saito/data/digraphs/bang-jensen-gutin_digraph-book.pdf#page=37)). Repeatedly delete a vertex while keeping a strong subtournament (choose an (n-1)-cycle); at each enlargement each new vertex is in a k-cycle, for every k>=3 not exceeding the current order. Thus c_k(T)>=n-k+1 for every strong n-site board. In particular n>=8 forces c3+c5+c7>=6+4+2=12, so every nontrivial SCC of a board with alpha1<=10 is of order <=7. All odd cycles lie within SCCs, and the packing polynomial multiplies under ordinal composition. Singleton SCCs are neutral.

Exhaustively extend isotypes through seven sites as in transfer 635; the **entire** list of strong factor polynomials with first coefficient <=10 is
```json
[{"n":3,"R":[4,1,2],"a":1,"b":0,"c":0},{"n":4,"R":[8,1,3,6],"a":2,"b":0,"c":0},{"n":5,"R":[16,1,3,7,14],"a":4,"b":0,"c":0},{"n":5,"R":[16,17,3,7,12],"a":5,"b":0,"c":0},{"n":5,"R":[8,17,3,6,13],"a":6,"b":0,"c":0},{"n":5,"R":[24,17,3,6,12],"a":7,"b":0,"c":0},{"n":6,"R":[32,1,3,7,15,30],"a":8,"b":0,"c":0},{"n":6,"R":[32,1,35,7,15,26],"a":9,"b":0,"c":0},{"n":6,"R":[16,1,35,7,14,27],"a":9,"b":1,"c":0},{"n":6,"R":[32,49,3,7,45,12],"a":10,"b":2,"c":0},{"n":6,"R":[32,49,3,39,45,4],"a":6,"b":1,"c":0},{"n":7,"R":[64,1,99,7,79,91,10],"a":9,"b":3,"c":0}]
```
Each row gives an actual witness and a,b,c in 1+a x+b x²+c x³. Convolve these polynomial factors, keeping sum of first coefficients equal to 10. This gives exactly 33 distinct full polynomials, all attainable by ordinal joins:
```json
["1,10,45,120,210,252,210,120,45,10,1","1,10,44,112,182,196,140,64,17,2","1,10,43,104,155,146,85,28,4","1,10,39,80,95,66,25,4","1,10,35,60,55,26,5","1,10,42,96,129,102,44,8","1,10,38,72,73,38,8","1,10,30,40,25,6","1,10,31,44,31,10,1","1,10,34,52,37,10","1,10,24,22,7","1,10,41,88,104,64,16","1,10,37,64,52,16","1,10,29,32,12","1,10,30,36,17,2","1,10,33,40,16","1,10,17,8","1,10,33,44,20","1,10,23,14","1,10,29,20","1,10,9","1,10,10,1","1,10,12,3","1,10,40,80,80,32","1,10,36,56,32","1,10,28,24","1,10,29,28,4","1,10,32,32","1,10,16","1,10,24","1,10,25,4","1,10,25","1,10,2"]
```
In particular alpha2 belongs to {2,9,10,12,16,17,23,24,25,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45}, so >=2 (the extremal polynomial is 1+10x+2x²). At alpha1=3 there are exactly two polynomials, 1+3x+2x² and 1+3x+3x²+x³. This supplies the literal small-cycle forcing proof at every order, not the archived false assertion that alpha2 stays exactly2.

The method generalizes: for fixed alpha1=A, summing c_(2j+1)>=n-2j over odd lengths bounds strong core order by O(sqrt A). Factor histograms can then be convolved along total alpha1. The finite grammar is exact but not an efficient universal inverse of H.
