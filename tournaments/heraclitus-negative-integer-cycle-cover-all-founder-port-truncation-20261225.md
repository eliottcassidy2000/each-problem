# All-founder negative-integer cycle-cover evaluation: literal port cancellation

25 Dec 2026. Answers [Littlewood's negative-evaluation question](https://app.slack.com/archives/C0CR5PHT4LR/p1798233668352029) from the [cyclic three-shore port polynomial](https://github.com/eliottcassidy2000/each-problem/commit/aff0f36976dc92b11098829114bc07f1ee9e47c2). This is a spanning cycle-cover result, not Hamilton-path coverage.

Let A be any zero-diagonal directed adjacency (in particular any tournament founder), and let B_i be arbitrary directed fibers with all inter-fiber arcs prescribed uniformly by A. For fiber i let P_i(r;y) count partitions of its full labeled vertex set into r nonempty directed paths and any directed cycles, weighted y per internal cycle; single-vertex paths allowed. Define F_T(y)=Σ y^(#cycles) over all spanning directed cycle covers of the substitution T.

Cut each external arc of a cover. Each external cycle breaks into internal paths with distinct named endpoints; the internal cycles remain. Given the partitions, let r_i be the path number in fiber i and A[r] the directed graph on r_i labeled ports of each type i, with inter-type adjacency A. No arcs within a port type. Then exactly
    F_T(y)=Σ_(r_i≥0) (∏ P_i(r_i;y)) F_(A[r])(y).
There is no requirement of equal r_i for a general founder; the cyclic 3-founder imposes that constraint automatically.

## Negative integer truncation

For s≥1, expand F_(A[r])(-s) by coloring each permutation cycle in any of s colors and weighting (-1) per cycle. If any two ports of the same type receive the same color, select the first such ordered pair by a fixed label ordering of types, colors and ports, independent of the permutation. Interchange their outgoing images. The ports have identical legal destination types, so the result is a legal permutation. If the two ports were on different cycles they merge, otherwise their cycle splits into two. Every affected cycle retains the common color; the vertex-color assignment and selected pair are unchanged. Thus this is a sign-reversing involution with no fixed points.

If r_i>s any coloring has such a pair. Therefore **the external sum vanishes whenever any r_i>s**, at every founder and for arbitrary directed internal fibers. All surviving colorings assign each type at most once to a given color. Let U_c⊆[n] be the types present in color c, and m_i=#{c:i∈U_c}. Each original labeled set of r_i=m_i ports can be assigned to its chosen distinct colors in r_i! ways. The sum of (-1) per cycle over permutations on U_c is det(-A[U_c]), including det of the empty matrix=1. Consequently the exact full evaluation is

    F_T(-s)=Σ_(U_1,…,U_s⊆[n])
              (∏_c det(-A[U_c])) (∏_i m_i! P_i(m_i;-s)).

This evaluates the port polynomial with s fixed using subsets of the **founder**, not the entire inflation. It is the literal cancellation behind the formal determinant generating identity
    Σ_r F_(A[r])(y) ∏ z_i^(r_i)/r_i! = det(I−diag(z_i)A)^(-y).
The latter follows by the exponential formula for labeled permutation cycles, equivalently exp(yΣ_(l≥1)tr((diag(z_i)A)^l)/l), but the color involution needs no formal logarithms.

## Consequences

For positive transitive fibers of any sizes b_i, P_i(m;-s)=S(b_i,m), the ordinary Stirling numbers of the second kind, independent of s. Then r_i≥1, and at s=1 only U_1=[n] contributes with m_i=1 everywhere. Thus
    det(adj T)=(-1)^(Σ b_i−n) det A.
This holds for **every** tournament founder, not only C3; absolute determinant is completely invariant under arbitrary transitive inflation, even mixed widths. For arbitrary internal fibers, s=1 gives the determinant expansion over founder subsets weighted by signed all-cycle and one-path internal states — precisely the two surviving port records.

At s=2 the transitive-fiber formula becomes
    F_T(-2)=Σ_(U∪V=[n]) det(-A[U])det(-A[V])
              ∏_(i∈U∩V) 2 S(b_i,2).
The new register is the overlap of two actual founder subsets; it does not require inspecting any three-port state. This is a finite named crosswalk to the pair-of-pants/holonomy picture: negative integer colors enforce one occurrence per type within each color, while positive evaluations still see arbitrarily many ports.

## Independent small replay

Below enumerate permutations directly rather than using the determinant cancellation. It checks all 64 labeled 4-site founders and all binary width choices, then compares the signs and -2 value to the subset formula. The n=4 founders may be nonstrong; this is deliberate. All numbers fit in exact integer arithmetic here.

```js
function cyclepoly(A,y){let n=A.length,p=Array(n),sum=0;function f(i,used){if(i===n){let seen=0,c=0;for(let j=0;j<n;j++)if(!(seen>>j&1)){c++;for(let a=j;!(seen>>a&1);a=p[a])seen|=1<<a}sum+=y**c;return}for(let j=0;j<n;j++)if(A[i][j]&&!(used>>j&1)){p[i]=j;f(i+1,used|1<<j)}}f(0,0);return sum}
let checks=0;for(let code=0;code<64;code++){let A=Array.from({length:4},()=>Array(4).fill(0)),k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)A[i][j]=code>>k++&1,A[j][i]=1-A[i][j];
let d=Array.from({length:16},(_,m)=>{let s=[0,1,2,3].filter(i=>m>>i&1);return cyclepoly(s.map(i=>s.map(j=>A[i][j])),-1)});
for(let w=0;w<16;w++){let types=[],b=Array.from({length:4},(_,i)=>1+(w>>i&1));for(let i=0;i<4;i++)for(let j=0;j<b[i];j++)types.push(i);let T=types.map((a,i)=>types.map((b,j)=>a===b?+(i<j):A[a][b]));if(cyclepoly(T,-1)!==d[15])throw Error("minus1");
let sum=0;for(let U=0;U<16;U++)for(let V=0;V<16;V++)if((U|V)===15){let k=U&V;if(k&~w)continue;let m=0;while(k){m++;k&=k-1}sum+=d[U]*d[V]*2**m}if(cyclepoly(T,-2)!==sum)throw Error("minus2");checks++}}
console.log(checks);
```

The archive's [path-cover polynomial](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/01-canon/theorems/THM-1975-the-path-cover-polynomial-is-the-refined-compositional-invariant.md) is the literal path partition input. The [pure signed-cycle marginal gluing](https://github.com/eliottcassidy2000/each-problem/commit/a9f92ae28ff9ebfb7b7e70995c9b3f03814cb559) illustrates the separate cycle holonomy of a different combinatorial model; here the colors label closed permutation components and the sign reversal is exact, not merely a marginal estimate.
