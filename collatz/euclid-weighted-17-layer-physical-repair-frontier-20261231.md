# Weighted 17-layer physical Collatz repair count

2026-12-31. Follows the [fixed-bank height barrier](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85), Hadamard's 17-layer unweighted inverse-count bound in the Slack research thread (1798687640.705369, correction 1798687648.230609), [Gauss's fixed-odd-departure physical count](https://github.com/eliottcassidy2000/each-problem/commit/2f59bf7c5a6f7457ac9eebe063fda1b0b209b62c), and Parmenides's weighted block bound (1798687670.630629). The new finite recurrence incorporates the odd count *on the same actual inverse path*. It improves the necessary sparse-odd repair threshold from 0.423 to >0.543 log2 Q at the critical total-length scale. No unrestricted Collatz assertion.

For shortcut T(x)=x/2 when even, (3x+1)/2 when odd, define f_l(y;u) as sum of u^o over all l-step positive inverse paths from y, where o is the count of odd inverse edges. The inverse even edge is y -> 2y and the inverse odd edge exists iff y=2 mod3, then y -> (2y-1)/3. Thus
    f_0=1,
    f_(l+1)(y;u)=f_l(2y;u)+1[y=2 mod3] u f_l((2y-1)/3;u).
Induction shows dependence only on y mod 3^l. All residues have positive representatives, and the indicated inverse step is then legal and positive; so the maximum of this finite table equals the actual supremum over y>0. Let F_l(u) be that maximum. Splitting physical paths gives F_(l+m)<=F_l F_m, so F_l<=C rho^l for any fixed t with rho=F_t^(1/t), C depending only on t,u.

Use u=3/4, integers N_l=4^l f_l. Exact enumeration of all residues through l=17 (last table streamed, 129140163 entries) gives:
    l       max N_l
    1       7
    2       37
    3       223
    4       1117
    5       6244
    6       31276
    7       165508
    8       783244
    9       4098724
    10      20324332
    11      102719428
    12      504045388
    13      2560933168
    14      12639156112
    15      64203876016
    16      322113893392
    17      1623538785328
Hence rho=(1623538785328/4^17)^(1/17)=1.3067801188381845... . All entries are integers below 2^53, so double storage is exact (integer multiplication and addition only).

## Joint height, time and odd count

Fix a prefix w of length k and a finite doubling-rail seed bank, independent of Q. Count starts x<=X whose trajectory enters a rail by k+L shortcut steps, after realizing w, with <=h odd steps in the intermediate suffix. Any such rail endpoint satisfies y+1<=(3/2)^(k+L)(X+1) since T(x)+1<=(3/2)(x+1). Thus a fixed seed has at most O(log(X+1)+k+L+1) possible ending rail heights. Sum over the actual suffix lengths l<=L, not fictitious padding beyond the rail seed. For each endpoint the count of paths with <=h odd edges is at most (4/3)^h F_l(3/4). The fixed original word has at most one inverse from each beginning of the suffix. Consequently the number of represented distinct classes mod Q is bounded by
    C' (log(X+1)+k+L+1) rho^L (4/3)^h.
The count is of actual starts, so passing to residues can only decrease it. With X<=Q^C0, fixed k, L<=alpha log2 Q+o(log Q), transporting even a fixed positive proportion of Q (or Q/7) classes forces
    h >= [(1-alpha log2 rho)/log2(4/3)+o(1)] log2 Q.
At alpha=2.006 the constant is 0.5436884130168357...; it exceeds 0.543 by exact comparison of integer powers below. This is a necessary frontier, not sufficient coverage. The 17-layer count also permits different weights and a lower-envelope optimization; this note certifies the single explicit feasible weight.

## Replay
```js
let f=new Float64Array([1]), out=[];
for(let t=1;t<=17;t++){
 const M=f.length,N=3*M,next=t===17?null:new Float64Array(N);let max=0;
 for(let r=0;r<N;r++){
  let z=4*f[(2*r)%M];if(r%3===2)z+=3*f[((2*r-1)/3)%M];
  if(z>max)max=z;if(next)next[r]=z;
 }
 if(!Number.isSafeInteger(max))throw Error("precision");
 out.push(max);if(next)f=next;
}
if(out.at(-1)!==1623538785328)throw Error("count");
const M=1623538785328n;
if(!(M**2006n*4n**9231n<2n**17000n*4n**34102n*3n**9231n))throw Error("bound");
```

The last inequality is exactly 2.006 log2 rho + .543 log2(4/3) < 1 after raising to the power 17000, no floating-point comparison.

Archive crosswalk: [height-adaptive inverse fibers](https://github.com/eliottcassidy2000/math/commit/a00e92698bda7211663e12cc0954e5331f64ddc2), [composition entropy](https://github.com/eliottcassidy2000/math/commit/6c835029e07a0191c5cb21007db591705c90c1c1), [inverse-height Mellin register](https://github.com/eliottcassidy2000/math/commit/1dd714eaf48755c91068c5765c07fd8876daf234). In contrast to a free word census, the finite recurrence charges actual admissibility and odd departure on one path. It does not itself control prefix debt or prove a geometric contraction globally.
