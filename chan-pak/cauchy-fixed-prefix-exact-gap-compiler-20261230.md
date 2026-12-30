# Exact all-height gap compiler for the five h=11 prefixes

This sharpens [the square-root collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/06993348aecdaeee8731cd72d685b13f79dc89fa) into an exact finite algorithm for each fixed gap d, without scanning all n up to the quadratic cutoff. The base definitions and S_i,C_i, Delta,K,A notation are exactly as in that proof.

For d>=1 choose the least power B>d. For every residue r in [0,B), set s=(r+d) mod B and enumerate all 25 ordered root pairs (i,j).

* No carry: for p=0,1 solve a=(C_i(r,p)-C_j(s,p))/Delta; admit only integral a>=0 of parity p. Delta cannot vanish here.
* Carry with a even: K=S_j(s)+C_j(s,1)-C_i(r,0). For delta=0,1 solve a=(2h delta-2K)/(2Delta-h); admit only nonnegative even integers with (a/2) mod2=delta.
* Carry with a odd: K=S_j(s)+C_j(s,0)-C_i(r,1), A=Delta+h. A=0 is impossible by the earlier mod-11 theorem. For 1<=t<=floor(log2(2824B)) and delta=0,1, solve the **single linear equation**
[
v=-\frac{2(K-\Delta)+h(3-2\delta)}{2^{t+1}A-3h}.
]
Admit only positive odd integers v, with ((v-1)/2) mod2=delta, and use a=2^t v-1. This is exactly the previous a+1=2^t(u+1) equation with v=u+1. The denominator is odd because h is odd, so nonzero. The t cutoff is proved by a+1<=2824B, not empirically chosen.

Each admitted solution gives n=Ba+r,m=n+d. Conversely an actual collision has exactly one branch, r, parity, and for odd a exactly one t and delta; its coefficient is nonzero, so it is found exactly once. This proves completeness and an O(d log d) count of candidate tests per fixed d on the fixed five-root bank (bit arithmetic costs separate).

## Exact census, all heights, d<=128

The compiler finds **2331** distinct ordered-by-parameter collisions in this entire range. The last smaller parameter is 10749922, at d=94, roots 3 and 2 (zero-based), common height 300047543. Thus no collision with 0<d<=128 survives n>10749922. The first 20 exact counts and last n agree with an independent direct hash census n<=300000 of all five literal recurrence sequences; this direct cutoff covers those 20 cases by the proved compiler. The d=94 witness exceeds the brute range by a factor of more than 35.

| d | exact count | last n |
|---:|---:|---:|
|1|20|975|
|2|7|2846|
|3|15|9023|
|4|6|190|
|5|16|16956|
|6|22|36990|
|7|10|785|
|8|6|799|
|9|13|51321|
|10|8|807|
|11|21|85112|
|12|14|8904|
|13|11|3043|
|14|13|49464|
|15|10|4034|
|16|5|562|
|17|18|5521|
|18|15|107638|
|19|7|5528|
|20|5|2200|
|21|17|112245|
|22|39|1660|
|23|23|172148|
|24|56|563704|
|25|7|1389|
|26|16|94000|
|27|26|153201|
|28|5|206|
|29|28|228976|
|30|19|23650|
|31|11|19588|
|32|3|195|
|33|17|24755|
|34|4|511|
|35|12|22384|
|36|27|821732|
|37|18|24144|
|38|11|22960|
|39|9|7475|
|40|10|16536|
|41|11|17275|
|42|26|897506|
|43|13|15320|
|44|61|5112|
|45|27|844257|
|46|4|8220|
|47|44|1339872|
|48|9|1628|
|49|40|2270192|
|50|23|180256|
|51|18|294497|
|52|8|13207|
|53|30|422496|
|54|7|2263|
|55|7|26706|
|56|9|7114|
|57|7|4687|
|58|8|31600|
|59|17|101581|
|60|6|1006|
|61|15|66262|
|62|15|20458|
|63|2|1304|
|64|3|855|
|65|18|109251|
|66|22|2326|
|67|19|79090|
|68|5|7654|
|69|6|13597|
|70|19|95424|
|71|14|59331|
|72|25|1681880|
|73|28|3326920|
|74|9|7527|
|75|18|58645|
|76|11|30476|
|77|11|38166|
|78|13|59738|
|79|15|36710|
|80|3|2741|
|81|11|66352|
|82|9|74934|
|83|7|53328|
|84|22|1901012|
|85|20|3748804|
|86|12|39569|
|87|5|44800|
|88|149|24573|
|89|11|28168|
|90|25|1909202|
|91|17|3756994|
|92|4|1154|
|93|36|1720785|
|94|95|10749922|
|95|44|2683344|
|96|9|2556|
|97|51|10061793|
|98|38|352768|
|99|62|9250784|
|100|6|21942|
|101|48|803904|
|102|11|63563|
|103|10|38257|
|104|22|202808|
|105|12|298231|
|106|10|97958|
|107|19|199926|
|108|21|2482628|
|109|8|10785|
|110|56|249816|
|111|15|25824|
|112|4|1604|
|113|6|20954|
|114|19|2468290|
|115|21|84715|
|116|25|267504|
|117|28|2212289|
|118|5|7401|
|119|15|3408320|
|120|11|11160|
|121|3|4605|
|122|14|253909|
|123|24|89890|
|124|7|1677|
|125|16|192785|
|126|12|105056|
|127|7|299056|
|128|3|2302|

Every candidate was additionally replayed by the literal f recurrence and checked for equal F values. No probabilistic independence or conjectural height estimate is involved. This is an exact local-spacing exclusion, not a density or coverage theorem for the full images.

Three archive links: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [first termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Hardy's [all-modulus capacity](https://github.com/eliottcassidy2000/each-problem/commit/46bfad8ffb80fc4f5469160377e7eaeb1fb59044) handles the complementary residue obstruction; this compiler retains exact shifts and heights.
