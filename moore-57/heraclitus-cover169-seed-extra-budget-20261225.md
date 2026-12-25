# Moore-57 cover169: pay the seed row's own extra-size budget

2026-12-25. Strengthens [cover167 isomorphism](https://github.com/eliottcassidy2000/each-problem/commit/70b8d9550aea0ea7673f7e9bd769204054a48a82): any change cover C of size c≤169 forces isomorphism by a permutation supported on C plus at most three outside rows. The new two cases use the same proof, except for an exact omitted seed charge.

For c≤169, define X by original outside row sizes ≥44 as before. Four such rows use at least 176−6=170 different centers, so |X|≤3. The original extra-size budget of each unaligned center is ≤δ=111.

A seed row containing k=2,3,4 centers consumes its OWN k−2 units at every one of its centers, even before any of the other clique rows are counted. Thus the two largest seed groups a≥b must obey

    a(b−1), b(a−1) ≤ 111−(k−2).

The maximum clique bound with seed size at most 4 and all row sizes≤s is
    K(s)=max_(k=2,3,4) [1+max(a+(k−1)b)]
under these budget constraints, 1≤b≤a≤s−1. (A singleton seed always forces a star.) Exact values by seed size are (45,47,49) at s=43, and (32,36,42) at s=28. The first max is 49, the second 42. The basic seed-existence cutoff is 38 because 3·38>111; it is dominated by both star thresholds 50 and 43.

```js
function Ks(s){
 let out=[];
 for(let k=2;k<=4;k++){
   let D=111-(k-2),v=0;
   for(let a=1;a<s;a++)for(let b=1;b<=a;b++)
     if(a*(b-1)<=D && b*(a-1)<=D) v=Math.max(v,1+a+(k-1)*b);
   out.push(v);
 }
 return out;
}
if(JSON.stringify(Ks(43))!=="[45,47,49]" || JSON.stringify(Ks(28))!=="[32,36,42]") throw Error();
```

After first full-star alignment, d_C≥55−50=5, hence residual row size≤floor(169/6)=28 (previously 27). The sharpened second pass still gives d_C≥55−43=12. The no-private inequality r(55−r)≤169 permits only r≤3 or r≥52. In the latter case r(1−144/c)≥31 while its left is ≤c−144≤25, contradiction. The at most three columns align by the previous Gram argument.

The final same-sign internal matching test still works: four such edges require eight vertices with summed internal degrees≥4·51=204; the actual common-neighbor union bound is c+28≤197. So the final difference cover is ≤15 as before. Apply the earlier cover≤56 relabeling and compose. Permutation support≤172; not necessarily contained in C, not a moved-support/rank result.

At 170 the four exceptional-row union bound can be equality, so the three-row guarantee no longer follows. The new seed tariff explicitly closes the small arithmetic gap 168–169 while retaining the exact graph hypotheses. No unrestricted degree-57 existence conclusion.
