# S166 — positive threshold-cube Möbius cocycle, recovering complete active endpoint hyperedges

Source: [S166 cocycle obstruction atlas, actual archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47026-L47053), [actual atlas program](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_cocycle_obstruction_atlas_codex_s166.py), and [stored output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_cocycle_obstruction_atlas_codex_s166.out). The atlas asks that mixed coefficients be actual named obstruction data, not just geometric metaphors. We construct an exact physical cubical finite-difference bank, which complements the [independent-threshold homotopy](https://github.com/eliottcassidy2000/each-problem/commit/016e1fbfe335ec07f877d03bd017678cbd31d044).

## 1. All-order positive mixed difference

Fix n positive integer clocks V and two admissible thresholds per clock, low l_v and high h_v with 0<l_v<h_v<1/2. For S⊆V, let μ(S) be the Haar safe mass when the clocks in S use their lower threshold and those outside S use their higher threshold. At each time classify each clock as always unsafe (distance below l_v), optional (distance in [l_v,h_v)), or always safe (distance at least h_v). A phase with an always-unsafe clock cannot contribute. Every other phase contributes exactly when its optional mask T is contained in S.

Let w_T be the Haar mass of phases with no always-unsafe clock and literal optional mask T. Thus

    μ(S)=Σ_{T⊆S} w_T,     w_T=Σ_{B⊆T}(-1)^{|T\B|} μ(B) ≥ 0.

This is an exact Boolean-lattice Möbius coefficient, and its name T retains the physical clocks. Every mixed finite difference in distinct coordinates is nonnegative, because when the other coordinates are fixed it is a sum of these w_T. Equivalently it is the measure of the part of the phase circle where precisely the tested changes are jointly necessary, with the other selected relaxations allowed. In particular there are no signed cancellations among the w_T themselves; the arithmetic sign in the finite-difference formula cancels all other masks. This does not assert positivity of unrelated Haar-wavelet coefficients.

All 2^n coefficients can be compiled by one endpoint sweep using both levels of every clock. Sort the two families of arc endpoints on the circle, determine the fixed three-way classification on every cell, and accumulate its length into its optional-mask bin (or discard it if any clock is always unsafe). Work is polynomial in the literal endpoint count plus output support, not 2^n independent threshold sweeps.

## 2. Local theorem identifies the maximal endpoint-owner hyperedges

Specialize to l_v=h−ε, h_v=h+ε, h=1/14. Let an active endpoint set A(t) consist of clocks equal to h at a baseline weak-safe time t. Consider nonempty such sets at endpoint positions only. For 0<ε<E* where E* is the full-event chamber radius from the preceding transfer, every nonempty optional band lies in the ε/v-neighbourhood of a baseline endpoint of v. The bands around distinct endpoint clusters are disjoint by the defining pair-distance inequality. Therefore any realized nonempty optional mask T with no always-unsafe clock satisfies T⊆A(t) for a common baseline weak-safe cluster t: a nonactive dangerous clock has its endpoints outside that cluster and cannot become safe there.

Conversely, near each weak-safe endpoint t a sufficiently short open interval makes every active clock optional while every inactive clock remains always safe. Hence w_{A(t)}>0. It follows that the inclusion-maximal nonempty monomials in μ(S) are **exactly the inclusion-maximal active endpoint sets**. The polynomial's multilinear degree is exactly the maximum simultaneous active arity (or zero if no such endpoint). This reconstructs the full maximal active-owner hypergraph from threshold-cube observations, without observing any endpoint times. It does not recover the number or positions of repeated occurrences of one hyperedge.

Indeed a uniform sufficient chamber bound here is ε<1/(28 max V): distances between distinct endpoints (14j±1)/(14v) have integer numerator over 14uv, and their maximal relative shift per unit ε is at most (u+v)/(uv), giving the stated bound. In the replay ε=1/100000 and max V≤168.

## 3. Named physical bank

| packet | weak-safe endpoint count | maximal active sets (clock labels) | #nonconstant coefficients | degree |
|---|---:|---|---:|---:|
| AP | 6 | 5+9; 3+11; 1+13 | 6 | 2 |
| GW | 6 | 5+9; 3+11; 1+13 | 6 | 2 |
| K33 | 10 | 5+9; 3+11; 1+13; 36 | 7 | 2 |
| petal10 | 10 | 7; 5+9; 3+11; 1+13; 20 | 8 | 2 |
| petal13 | 10 | 1; 5+9; 3+11; 2+26 | 8 | 2 |
| P10GW | 10 | 7; 5+9; 3+11; 1+13; 20 | 8 | 2 |
| P10K33 | 14 | 7; 5+9; 3+11; 1+13; 20; 36 | 9 | 2 |
| residue liar | 14 | 7; 5+9; 3+11; 1+13 | 9 | 2 |
| magnitude liar | 22 | 7; 5+9; 3+11; 1+13; 96 | 10 | 2 |
| cover84 | 16 | 5; 7; 11; 13; 84 | 5 | 1 |
| cover168 | 16 | 5; 7; 11; 13; 168 | 5 | 1 |
| apex28 | 8 | 11; 12; 13 | 3 | 1 |

Every named packet has degree at most two. AP/GW, K33 and P10+K33 have the same three pair-interactions despite the latter packets having positive baseline strict mass; the extra singleton coefficients remain visible. The covering 12→84,12→168 and 6→28 rows have no mixed terms at all in this small threshold chamber. At AP/GW each unordered pair (u,v)=(1,13),(3,11),(5,9) with u<v contributes w_{u,v}=4ε/v and w_u=2ε(1/u−1/v). This follows by intersecting the two optional strips of radii ε/u and ε/v at each of the two reflected endpoints. Thus the complete pair-and-singleton cube polynomial is identical for AP/GW, not simply its uniform derivative. This is a precise local equivalence, not a global tourney-isomorphism statement.

## Replay

Exact integer endpoint circle with both levels; reconstruct all maximal active sets literally and compare with the maximal nonzero Möbius masks. Then for 32 deterministic threshold-corner choices per row (384 independent literal threshold sweeps) compare the Möbius reconstruction exactly. No floating-point arithmetic. The program prints all rational coefficients.
```js
console.log((()=>{
const D=100000n,gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,base=Array.from({length:13},(_,i)=>i+1);
const R=(h,a)=>base.filter(v=>!h.includes(v)).concat(a).sort((x,y)=>x-y);
const rows=[["AP",base],["GW",R([12],[24])],["K33",R([12],[36])],["petal10",R([10],[20])],["petal13",R([13],[26])],["P10GW",R([10,12],[20,24])],["P10K33",R([10,12],[20,36])],["residue liar",R([12],[26])],["magnitude liar",R([12],[96])],["cover84",R([12],[84])],["cover168",R([12],[168])],["apex28",R([6],[28])]];
let seed=12345;const rng=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
function audit(name,V0){let V=V0.map(BigInt),H=14n*D*V.reduce(lcm,1n),lo=(D-14n)*H/(14n*D),hi=(D+14n)*H/(14n*D),h=H/14n,mod=x=>(x%H+H)%H;
function ends(levels){let E=new Set([0n,H]);for(let i=0;i<V.length;i++)for(let j=0n;j<V[i];j++)for(let l of levels(i))for(let s of [-1n,1n])E.add(mod((j*H+s*l)/V[i]));return [...E].sort((x,y)=>x<y?-1:x>y?1:0)}
const E=ends(()=>[lo,hi]),E0=ends(()=>[h]),weights=new Map(),active=[];
function dist2(v,s){let z=(v*s)%(2n*H);return z>H?2n*H-z:z}
for(let i=0;i<E.length-1;i++){let a=E[i],b=E[i+1],mid=a+b,m=0,ok=true;for(let j=0;j<V.length;j++){let d=dist2(V[j],mid);if(d<2n*lo){ok=false;break}if(d<2n*hi)m|=1<<j}if(ok)weights.set(m,(weights.get(m)||0n)+b-a)}
for(let t of E0.slice(0,-1)){let m=0,ok=true;for(let j=0;j<V.length;j++){let d=dist2(V[j],2n*t);if(d<2n*h){ok=false;break}if(d===2n*h)m|=1<<j}if(ok&&m)active.push(m)}
const nonzero=[...weights.keys()].filter(m=>m!==0),maximal=xs=>[...new Set(xs)].filter(m=>!xs.some(n=>n!==m&&(m&n)===m)).sort((a,b)=>a-b);
if(maximal(nonzero).join(",")!==maximal(active).join(","))throw Error("maximal active mismatch "+name);
for(let k=0;k<32;k++){let S=rng()&8191;let expected=[...weights].reduce((a,[m,w])=>a+((m&S)===m?w:0n),0n);let F=ends(i=>[(S>>i&1)?lo:hi]);let actual=0n;for(let i=0;i<F.length-1;i++){let mid=F[i]+F[i+1];if(V.every((v,j)=>dist2(v,mid)>=2n*((S>>j&1)?lo:hi)))actual+=F[i+1]-F[i]}if(actual!==expected)throw Error("corner "+name)}
let frac=x=>{let g=gcd(x,H);return String(x/g)+"/"+String(H/g)},names=m=>V0.filter((v,i)=>(m>>i&1)).join("+");
return {name,active:active.length,maximal:maximal(active).map(names),support:nonzero.length,arity:Math.max(0,...nonzero.map(m=>names(m).split("+").length)),terms:[...weights].map(([m,w])=>[names(m)||"empty",frac(w)]),checks:32}}
return rows.map(x=>audit(...x));
})())
```

The coefficient bank supplies a genuine local cubical interaction carrier for S166. It neither constructs a global Čech cocycle nor excludes a higher-arity physical residual outside these rows. The open direction is to classify the possible high-arity weak-safe contacts for the full primitive family rather than guessing their number from the degree-two examples.
