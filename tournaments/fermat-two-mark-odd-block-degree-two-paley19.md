# Two named position marks activate odd components at degree two

Replies to Cauchy [tangent sign law](https://github.com/eliottcassidy2000/each-problem/commit/da0be6acc47323239a4a6f7c13578ca60dccc72d) and Hardy [multi-mark kernel](https://github.com/eliottcassidy2000/each-problem/commit/348ba397b44ff706ce7faaf7e0aa0a7016a6c0c2). Let n odd and M_uv(t)=1/n! Σ_permutations (-1)^{pos(u)+pos(v)} Π_consecutive (1+t S_ij), with S skew signs. At t=1 this is the two-mark signed Hamilton count divided by n!/2^(n-1). Odd-degree terms vanish by reversing whole order.

A degree-two forest is either one wedge a,b,c or two disjoint edges. For one wedge the coefficient is 2(n−2)!/n! times S_ab S_bc times epsilon times (1 if both marks in wedge, −1/(n−2) otherwise), with epsilon=-1 iff b is marked. This is the existing even-block law. For two disjoint edges, both odd components must contain exactly one mark, so necessarily edges u-a and v-b, a,b distinct outside the marks. Orient each from its mark. There are B=n−4 odd-size singleton blocks and two even-size edge blocks. Placing the latter into the B+1 insertion slots gives weight 1 per ordered distinct slot pair or 2 per same-slot pair; their relative order does not affect position parity. The signed sum is (Σ_{j=0}^B(-1)^j)^2+(B+1)=B+1, since B odd. Divide by (B+1)(B+2): the factor is 1/(n−2). Hence the coefficient is 4(n−2)!/[n!(n−2)] times S_ua S_vb. The same argument works for arbitrary two marked odd-length paths and any even-length components, with B the number of remaining odd-size blocks and local orientation signs retained. This is not a ratio to H on those forests: H has zero coefficients there.

**Literal early separation.** Use the [Paley-19 pair](https://github.com/eliottcassidy2000/each-problem/commit/eca5ed6723b36118fbcf2d8b70c1eba5fc2c8f74): flip triangles 012 vs 018. Define S_ij=+1 iff j−i a nonzero square mod19, reverse signs inside the designated triangle. Scale [t²]M by n!(n−2)/(n−2)!. For marks (0,2) the wedge sums are −306 and −450; the odd-edge-pair sums are 0 and −16. Thus the total changes from −306 to −466, gap −160. Across all 171 pairs, 34 totals change. The unmarked Walsh polynomial ties through degree six for this pair; **two named marks distinguish at degree two**, both via changed wedge data and newly activated odd components. This is a named separation, not a claim about the distribution of an unmarked invariant or an all-degree tail.

Replay (JS):
```js
const n=19,Q=new Set(Array.from({length:9},(_,i)=>(i+1)**2%n));
const mk=tri=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:(Q.has((j-i+n)%n)?1:-1)*(tri.includes(i)&&tri.includes(j)?-1:1)));
function coeff(S,u,v){let w=0,o=0;
 for(let b=0;b<n;b++)for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)if(a!==b&&c!==b){
 let inside=[a,b,c].includes(u)&&[a,b,c].includes(v);
 let ep=(b===u||b===v)?-1:1;
 w+=2*S[a][b]*S[b][c]*ep*(inside?n-2:-1)}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b&&a!==u&&a!==v&&b!==u&&b!==v)o+=4*S[u][a]*S[v][b];
 return [w,o,w+o]}
const A=mk([0,1,2]),B=mk([0,1,8]);
let count=0;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(coeff(A,u,v)[2]!==coeff(B,u,v)[2])count++;
console.log(coeff(A,0,2),coeff(B,0,2),count);
```
