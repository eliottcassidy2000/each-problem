# Actual-prime cold-collar aliases and an eventual Pascal transport bound

Status: finite actual-prime certificates and a lemma for one variable input. Neither is a proof or a counterexample to the anchored Gilbreath conjecture. All heights below use **half-gaps**.

## Two actual windows at a dyadic split

Take the consecutive-prime windows from 1,072,459 to 1,072,657 and from 1,239,529 to 1,239,643. Their nine half-gaps are respectively
`(6,23,10,3,35,7,3,2,10)` and `(2,9,9,7,5,3,4,6,12)`. After four folds the rows are
`(17,2,1,1,17)` and `(3,2,1,1,3)`. Thus their complete cold words, hot-end masks, signed contrasts, outgoing end parities and marked central half-gap residues modulo 30 agree. Their final apices are 2 and 0. In particular even an actual-to-actual comparison can cross the cap-zero decision without changing those reports. **These are different prime flanks:** the claim is about the specified report, not equal ordered prime residues, equal raw flanks, or a shared verified arithmetic transport between windows.

At smaller dyadic split depths the same phenomenon is impossible when “hot” means strictly larger than each interior value. At depth 1 there is no interior and the apex is the absolute contrast. At depth 2 with row `(L,a,R)`, strict heat gives `|(L-a)-(R-a)|=|L-R|`. Thus split depth 4 is sharp for this observation model.

For this particular cold word the left drivers are `(2,1,1)` and the right drivers are `(1,0,1)`. For equal hot heights h>2 the apex is `||h−4|−|h−2||`, giving 0 at h=3 and 2 for every integer h≥4. Identical cold words really give identical drivers, not identical residuals. This extends the [synthetic one-source 31-cell example](https://github.com/eliottcassidy2000/math/blob/25f6c71f958c24d6e45e27c217822dac848838b0/research/gilbreath_31_cold_cells_shared_source_reset_counterexample.md) in a different direction: both input windows are actual, but the unmarked flanks are not held fixed. The [edge-sum formula](https://github.com/eliottcassidy2000/math/blob/c4584f3e17d59bd73f30fda1f5b7487dd05d09a9/research/gilbreath-two-hot-ends-exact-edge-sum-threshold.md) explains the eventual value, not the smaller branch.

## Uniform eventual Pascal support for one large donor

Replace one entry of a nonnegative tape by H; retain all other entries in [0,M]. Write F_0=0 and F_1=1 for Fibonacci numbers. At depth d, for all H≥F_(d+1) M, every folded entry is either constant in H or H minus a nonnegative toll. The coefficients of H are exactly the one-source Pascal row mod 2. Consequently at a power-of-two depth all but the two extreme surviving sites of its cone are H-independent on this entire ray.

Proof: at depth t maintain a bound T_t on tolls and C_t on constants. Initial bounds are T_0=0 and C_0=M. Two constants subtract to magnitude ≤C_t; two H-terms cancel with magnitude ≤T_t; a mixed cell has form H−(toll+constant) so long as H≥T_t+C_t. The outgoing bounds are T_(t+1)=T_t+C_t, C_(t+1)=max(T_t,C_t). For t≥1 these upper bounds are F_(t+1) M and F_t M, respectively. The mixed gate is exactly XOR on the two coefficients. At a dyadic depth 2^k the row of (1+X)^(2^k) over F₂ is 1+X^(2^k). This is a sufficient universal threshold, not a sharp bound and not a bound on actual prime gaps. On a fixed collar the same propagation with exact tolls gives a cheaper certified onset by taking the largest mixed-gate threshold encountered.

## Standalone fixture replay

```js
const prime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true};
const fold=r=>r.slice(1).map((x,i)=>Math.abs(x-r[i]));
for(const [a,b,expected,apex] of [
 [1072459,1072657,[17,2,1,1,17],2],
 [1239529,1239643,[3,2,1,1,3],0]
]){
 const p=[];for(let x=a;x<=b;x++)if(prime(x))p.push(x);
 if(p.length!==10||p[0]!==a||p.at(-1)!==b)throw Error("consecutivity");
 let r=p.slice(1).map((x,i)=>(x-p[i])/2);if(r[4]%30!==5)throw Error("marked residue");
 for(let j=0;j<4;j++)r=fold(r);
 if(String(r)!==String(expected))throw Error("collar");
 while(r.length>1)r=fold(r);
 if(r[0]!==apex)throw Error("apex");
}
```
