# Deep negative rounded Collatz: the central inverse ancestor exponential rate is sharp even under the full physical cap

2026-12-24. Extends [Hadamard's four-way inverse ancestry](https://github.com/eliottcassidy2000/each-problem/commit/b88d6cfdc5493a92b822e5a99465c04d9e9ece21) and [deepest-row saturation plus exact physical entrances](https://github.com/eliottcassidy2000/each-problem/commit/1cbd2f349f374be9c4ef78b22ca0c31a93e63711). We prove a matching exponential-order LOWER witness for the central inverse count. This includes the entire reverse path's cap, not merely reachability of its initial state.

Let h>=1, fix terminal debt -h and reverse length h, and let N=3^h, M=2N-3. Let V_h(B) count those distinct inverse ancestors with starting debt also -h, whose actual reverse word remains in [-h,0] and whose ancestor and target are root-reachable in cap [-h,1]. Define V_h^*=max over integer terminal carries B in [0,M].

The former upper bound gives V_h^*<=M+1. The new lower bound is

    V_h^* >= Catalan_(h+1) floor((9/4)^h)/(2·3^h-2)
            = Omega(3^h/h^(3/2)).

Consequently (V_h^*)^(1/h)→3. Relative to all 4^h inverse histories, the maximum cap-compatible central fraction has exponential rate exactly 3/4. Relative to just the central binomial slice binom(2h,h) it has the same exponential rate, up to polynomial factors. No uniformly stronger exponential bound is possible from that physical-cap condition. This is a family of finite relative-controller witnesses, not a trajectory of one ordinary Collatz integer through growing h.

## 1. Catalan reverse words and the affine numerator

For a reverse pair mark v in {0,1,2,3}, write j_v=(0,1,1,2), C_v=(0,1,2,5). Choose h such marks in reverse order. Let J_i be their cumulative odd count, d_i=i-J_i. Relative to terminal debt -h, the debt after i inverse steps is -h+d_i. Thus central paths staying at or above -h are precisely d_i>=0 for all i and d_h=0. They also stay nonpositive automatically since d_i<=i<=h.

There are exactly

    D_h = binom(2h,h)-binom(2h,h+2)=Catalan_(h+1)

such words. This is the reflection principle for lazy increments +1,0,-1, with two colors for each neutral step, since the first violated path is reflected at the lower wall and the unrestricted count at displacement2 is binom(2h,h+2).

Define C_i to be the ordinary affine numerator of the i-pair suffix, with C_0=0. Adding an earlier marked pair gives

    C_(i+1)=4 C_i + 3^J_i C_v.

The key upper bound is termwise and retains the path constraint. If the next pair has j=2, nonnegative debt requires J_i<=i-1, thus 5·3^J_i <= (5/3)3^i < 2·3^i. If j<=1, then C_v<=2 and J_i<=i. In all cases

    C_v 3^J_i <= 2·3^i.

Therefore the tail of the normalized cumulative numerator obeys

    0 <= C_h/4^h - C_i/4^i
       <= sum_(j=i)^(h-1) 2·3^j/4^(j+1)
        = 2[(3/4)^i-(3/4)^h].

Equality simultaneously at all prefixes is attained by the constant v=2 word (one odd each pair, C=2).

## 2. A whole interval of terminal carries is physically admissible for EVERY central ballot word

For a given word let

    A=(9/4)^h,     b*=N C_h/4^h.

Choose ANY integer terminal carry B in [b*,b*+A]. We show that all h inverse states stay in the physical cap and carry range.

From the exact earlier common-tape theorem, the rounded inverse digits are determined by the terminal carry through Z_0=B, Z_(i+1)=ceil(4 Z_i/3). Set E_i=Z_i-(4/3)^i B. Since the rounding error per step lies in [0,2/3], we have

    0<=E_i<=2[(4/3)^i-1].

The exact inverse-affine formula at intermediate i is

    B_i=Z_i -3^(h-i)C_i.

All inverse edges are integral and legal, because the target is deep enough through every step; the common tape was not chosen independently of the actual target. Write δ=B-b*, 0<=δ<=A. Then

    B_i=(4/3)^i[δ+N(C_h/4^h-C_i/4^i)]+E_i >=0.

Use the tail bound:

    B_i <= 2N-2 +(4/3)^i(δ+2-2A)
         <= 2N-2 -(4/3)^i(A-2)
          < 2N-2,

since A>2 for h>=1. Integrality yields B_i<=2N-3=M, INCLUDING i=0 and i=h. The debt path was already confined to [-h,0]. In particular both endpoint carries are within the exactly reachable deepest interval. The prior constructive theorem supplies actual root entrance of the ancestor within 11h-4 digits, and then the literal common forward rounded tape reaches the designated terminal, never crossing below -h. The cap U=1 suffices; every intermediate state is thus reached by a real finite rounded word.

Each ballot word therefore admits at least floor(A) different integer terminal carries, because its interval length is A and all its integer members were just shown to lie in [0,M]. No independence between endpoint and path-cap tests is assumed.

## 3. Averaging yields sharp exponential order

Count the pairs (central ballot word, qualifying terminal carry). There are at least D_h floor(A). There are M+1=2·3^h-2 possible terminal carries. At any fixed B all inverse branches have the same whole rounded input tape, and distinct parity-mark choices give distinct ancestor states by forward determinism (the prior inverse theorem). Consequently one target B has at least

    D_h floor(A)/(2·3^h-2)

distinct valid and physically reachable central inverse ancestors.

By D_h=Catalan_(h+1) ~4^(h+1)/(sqrt(pi) (h+1)^(3/2)) and A=(9/4)^h, the bound is Omega(3^h/h^(3/2)). It matches the previous carry-range upper bound O(3^h) in exponential order. Even the stronger requirement that the full inverse path stays inside the cap and that the ancestor has a short root entrance cannot improve the maximum exponential rate below3. At a fixed arbitrary target the count may be much smaller.

In addition the number of terminal carries supporting at least half this average is Omega(3^h/h^(3/2)): because a target never contributes more than M+1, the total contributions from fewer such targets would fail the pair-count lower bound. Thus there is a polynomial-density set of targets with the exponential-order phenomenon, not merely one isolated terminal carry. We have not proved uniformity or a sharp polynomial factor.

## Exact replay

This checks all central ballot paths and all integer carries in the certified interval for h<=6, totaling 64,539 actual inverse-path controls.

```js
const J=[0,1,1,2],C=[0,1,2,5],mod=(x,n)=>(x%n+n)%n;
let controls=0,rows=[];
for(let h=1;h<=6;h++){
 let N=3**h,M=2*N-3,D=4**h,paths=[];
 function dfs(d,j,c,w){
  let i=w.length;
  if(i===h){if(d===0)paths.push([c,w]);return}
  for(let v=0;v<4;v++){
   let d2=d+1-J[v];if(d2<0||d2>h-i-1)continue;
   dfs(d2,j+J[v],4*c+C[v]*3**j,w+v)
  }
 }
 dfs(0,0,0,"");
 let hist=new Uint32Array(M+1),count=0;
 for(let [c,w] of paths){
  let lo=Math.ceil(N*c/D),hi=Math.floor((N*c+N*N)/D);
  for(let b=lo;b<=hi;b++){
   if(b>M)throw Error("target");
   let s=-h,B=b;
   for(let x of w){
    let v=+x,e=mod(-B,3);
    B=(4*B-C[v]*3**(-s)+e)/3;s+=1-J[v];
    if(!Number.isInteger(B)||B<0||B>M||s< -h||s>0)throw Error("path")
   }
   if(s!==-h)throw Error("central");
   hist[b]++;count++
  }
 }
 controls+=count;
 rows.push([h,paths.length,count,hist.reduce((a,b)=>Math.max(a,b),0)]);
}
console.log(rows,controls);
if(controls!==64539)throw Error("count");
```

Rows (h, ballot paths, qualifying target/word pairs, max counted for one target):
(1,2,5,2),(2,5,26,4),(3,14,158,8),(4,42,1074,16),(5,132,7606,36),(6,429,55670,84).
All interval endpoints are exact at these small heights.

### Archive crosswalk

- [Strict versus weak tie convention](https://github.com/eliottcassidy2000/math/commit/3c9216fb3aff38524f823d0550de1a03e15e4a30) suggests retaining the inclusive physical cap and its genuine endpoint slack. The strict inequality before integer rounding is what yields B_i<=2N-3.
- [Wide concentration extremality](https://github.com/eliottcassidy2000/math/commit/4bca50a91195da1cb7d7fff6c949cc130233aa0d) distinguishes bounds on typical mass from worst members. Here a double count proves existence of high-occupancy targets without claiming uniform counts.
- [Hyperbola per-cell count and explicit witness cover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2039-from-kind-pasteur-2026-07-10-kps-2026-07-10-s127-1-hyper.md) motivates actual witness intervals for every admissible path, then counting their overlap instead of treating separate filters as independent.
- [Shannon's one-base effective affine slices](https://github.com/eliottcassidy2000/each-problem/commit/617be80a1fd3c7ad67b2621fe6a6fe97070add69) retains the exact coefficient carry. Likewise the literal C_i prefix numerator is essential to our shared terminal interval.

Next: find finer target-dependent local counts or the sharp polynomial factor. These inverse bounds do not settle forward typical debt, rounded-return rate 3, or the Collatz conjecture.