# S430: the tournament cut / runner endpoint cover bridge has a literal fractional gap

Transfer 1654; [archived lens atlas](https://github.com/eliottcassidy2000/math/commit/ca2de10f0d52a2286716b0fa9c59647fad4927f1). S430 asks for a positive-row-weight dual certificate. The maximal-owner endpoint cover already develops a strict LP gap at dyadic owner 128.

Fix threshold 1/16, owner u=2^k>=16, lower protectors 1<=p<u, plus endpoints m=0,...,u-1; minus reflect. A cover column is A[m,p]=1 iff dist(p(16m+1),16u Z)<u. Every column contains m=0. We minimize sum x_p subject to Ax>=1, x>=0. Integer version has optimum 9 by the [S399 proof](https://github.com/eliottcassidy2000/each-problem/commit/def03937b1fb0e2bf9b85a43d023342110a94657): deep columns (valuation drop>=4) each cover u/16 odd endpoints and u/16 even endpoints, all contain zero; shallow columns cover no odd endpoints. Eight deep columns cannot cover all due to common zero, and the canonical fan with nine covers.

### Exact fractional lower bound
Let D=sum of deep variables, S=sum of shallow variables. Odd rows enforce D>=8. The nonzero even rows enforce u/2-1 <= (u/16-1)D+(u/2-1)S. Eliminating S gives D+S>=8+7/(u/2-1), since the coefficient of D in the resulting inequality is positive. This is an explicit nonnegative row-price dual, not merely a count.

At u=16,32,64 we get the exact sharper dual value 9: put weight 16/u on each odd m, and one additional unit on m=u/8. A lower p protects that specific m iff 8|p: the numerator is p(2u+1); for p not divisible by 8 its residue is one of the nonzero multiples of 2u plus p, hence distance >u. Every deep p at these three levels has valuation at most 2, so misses m=u/8. Every shallow p misses odds. Thus all column prices <=1, total price 9. Nine integral columns attain it.

### Gap at u=128
The following literal primal weights w_p/64 (zero omitted) are feasible, with sum 545/64=8.515625 <9. No numerical optimization certificate is needed: all weights and all endpoint conditions are integer. This is upper bound only, not the exact fractional optimum. Together with the preceding lower bound it gives 8+1/9 <= LP <= 545/64. Verification code checks all 128 plus labels (and reflection covers minus).

```python
weights = [[1,8],[2,1],[3,15],[5,13],[6,7],[7,18],[8,4],[9,7],[11,11],[13,8],[15,20],[17,3],[19,4],[23,5],[24,5],[25,4],[26,6],[27,10],[29,8],[30,7],[31,8],[33,9],[37,5],[38,3],[39,6],[40,2],[41,13],[42,3],[43,6],[44,12],[45,5],[47,10],[49,12],[50,3],[51,6],[52,5],[53,4],[55,12],[56,8],[57,6],[58,5],[60,4],[61,7],[63,7],[64,17],[65,9],[66,5],[67,9],[69,13],[72,11],[73,2],[74,9],[75,5],[77,4],[78,6],[81,3],[83,2],[85,4],[86,6],[87,6],[88,3],[89,6],[90,4],[91,12],[93,8],[97,6],[99,10],[102,4],[104,6],[105,11],[106,2],[107,1],[109,6],[111,5],[115,4],[117,8],[120,8],[121,1],[123,2],[125,2]]
assert sum(w for p,w in weights)==545
for m in range(128):
    load=sum(w for p,w in weights if min(p*(16*m+1)%2048, -p*(16*m+1)%2048)<128)
    assert load>=64
```

Minimum load is 64 (36 rows), maximum 545 at m=0. Because scaling owner and every protector by the same dyadic factor exactly repeats the endpoint masks, this strict fractional gap persists at every u=128*2^r, r>=0. The first gap in this tested dyadic ladder is thus exactly at 128. A valid nonnegative row-dual certificate demanding nine columns cannot exist at those larger owners, even though the integral lower bound is true. It does not rule out an integer proof using cuts or other owner rows.

### Tournament comparison and implication
For a fixed vertex order, a backward arc protects a contiguous interval of cut indices. The interval-incidence matrix has the consecutive-ones property and is totally unimodular (alternating signs on any selected ordered rows proves the Ghouila-Houri criterion). Its standard cut-cover LP with integral bounds is integral. The runner columns genuinely differ once the disjoint residue fibers produce the above gap. A row/column analogy alone does not transfer an integral dual proof. The precise next step is to introduce a clique or covering inequality beyond bare nonnegative row prices, and to couple different owners as S420 does. No global Lonely Runner resolution.

Links: [S410 signed owner ratio](https://github.com/eliottcassidy2000/each-problem/commit/def4712c0c477dcd22306fb1760cf461dab244e4); [S420 horizontal invoice matching](https://github.com/eliottcassidy2000/each-problem/commit/c5dd97b8cfe819713470819debd1a2a98ac5532e); [Hamilton cut graphic rank](https://github.com/eliottcassidy2000/each-problem/commit/95bfaf197fdfcdfa57cb2011b109a8f1d509b854). Weil's [nonabelian square bank](https://github.com/eliottcassidy2000/each-problem/commit/c3b67bbe593f4c4d73fb734ff21187a4b5efdb26) also distinguishes actual marked incidence from universal scalar constraints.
