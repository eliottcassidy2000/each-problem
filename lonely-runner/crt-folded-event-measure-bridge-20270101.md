# S86c transfer: exact two-clock event bridge by CRT folding

Source: [S86c, archived June 22](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50523), [actual LRCEventMeasureBridge.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCEventMeasureBridge.lean) and LRCWitnessBonferroni, LRCWitnessPartA. Source is the generic probability measure handoff, not a new unconditional physical statement. Its later concrete specializations identify goodSet/safeSet and denseSet/coverSet. The direct floor is Bonferroni and the wide cover margin. This paper proof is a different refinement when the physical clocks separate. No Lean build or unrestricted LRC claim.

## Exact marked CRT readout

Let A,B be measurable circle sets, g,h positive integers, d=gcd(g,h), G=g/d,H=h/d. Write A_g={t:{gt} in A}, B_h similarly. Define
F_{A,H}(u)=H^{-1} sum_{i=0}^{H-1} 1_A((i+u)/H),
F_{B,G}(u)=G^{-1} sum_{j=0}^{G-1} 1_B((j+u)/G).
Then
mu(A_g cap B_h)= integral_0^1 F_{A,H}(u) F_{B,G}(u) du.
The means of the two folds are mu(A),mu(B). Proof: multiplication by d preserves Haar, then write t=(k+u)/(GH), 0<=k<GH. Residues k mod H and k mod G independently range over all pairs by CRT, so at fixed u the product factors. Integrate u. No statistical independence of the original events is assumed: the residual coordinate u stays shared.

Suppose A and B consist (modulo null boundaries) of m,n disjoint circular arcs, including the convention m=0 for empty or whole circle. For an arc of length l and start a, its H-count is floor(Hl)+indicator of a circular residual arc R with start {Ha}, length {Hl}. If the length is an integer multiple of 1/H, the residual vanishes. Hence exact covariance:
mu(A_g cap B_h)-mu(A)mu(B)
= 1/(GH) sum_{i,j}[mu(R_i cap S_j)-mu(R_i)mu(S_j)].
This uses only the two marked endpoint decks at their opposite clocks, not a fully expanded ruler. In particular range(F_A)<=min(1,m/H) and analogously for B. Cauchy and the variance range bound give the sharp general estimate
|mu(A_g cap B_h)-mu(A)mu(B)| <= min(1,m/H) min(1,n/G)/4.
The constant 1/4 is sharp: take m<=H disjoint arcs in distinct H-cells, each contained in the first half of its cell, of length 1/(2H); choose n<=G arcs likewise. Both folded values are their maximum on the same half interval and zero otherwise. Choose the second half instead for negative equality. For m>H or n>G the saturated bound is attained with at most the corresponding cell count; extra tiny intervals can approximate it if exactly that many components is required. A sharper shape-specific bound follows immediately by summing the exact two residual-length Fréchet bounds (or evaluating the direct intersections).

Thus the concrete GOOD/GP witness in the source, whenever the large differences E are all multiples of g and the small speeds P are all multiples of h, has a second lower bound
mu(GOOD(E/g))*mu(G_P(P/h)) - min(1,m/H)min(1,n/G)/4.
Take the maximum of this and the old Bonferroni lower bound. The full two-clock separation is essential: common scaling alone yields G=H=1 and does not imply independence. This theorem controls only that separated shape regime. The original Part A approximation and the universal wide margin remain separate.

## Exact physical example
E0={0,1,...,11}, P0={1}, g=31,h=37. Use GOOD = max cyclic gap >1/7 and GP = distance to integer >=1/14 (endpoints have zero mass). Denominator 194040, GOOD open cells, merged up to null endpoints:
[0,15120],[27720,33264],[36960,41580],[44352,51480],[59400,69300],[73920,79200],[89320,104720],[114840,120120],[124740,134640],[142560,149688],[152460,157080],[160776,166320],[178920,194040].
The first and last join circularly, so m=12, n=1. The exact marginal masses are 13823/24255 and 6/7. The CRT lower bound is >.48587 vs Bonferroni .4270459. The literal scaled physical intersection is 13602052/27820485=.48892217. In contrast the product of marginals is .48848838. Thus the difference is real but much smaller than a marginal-only union bound. The example is a slow-phase event, not an assertion that arbitrary physical speed vectors have this shape.

## Replay
Below enumerates all unions of arcs from 2..5 endpoint cells and all coprime clocks <=7, including empty/full events. All 47,600 rows independently agree with the direct joint cells and obey the sharp bound; 440 attain equality with nonzero bound. The arithmetic of midpoint reads can use integer division (all denominators small).

~~~js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function runs(mask,L){if(mask===0||mask===(1<<L)-1)return 0;let c=0;for(let i=0;i<L;i++)if((mask>>i&1)&&!(mask>>((i+L-1)%L)&1))c++;return c}
let checks=0,sharp=0;
for(let L=2;L<=5;L++)for(let G=1;G<=7;G++)for(let H=1;H<=7;H++)if(gcd(G,H)==1)for(let a=0;a<1<<L;a++)for(let b=0;b<1<<L;b++){
 let D=L*G*H,count=0,sa=0,sb=0,prod=0;
 for(let k=0;k<D;k++){let A=a>>(Math.floor((2*k+1)*G*L/(2*D))%L)&1,B=b>>(Math.floor((2*k+1)*H*L/(2*D))%L)&1;count+=A&B;sa+=A;sb+=B}
 let na=0,nb=0;for(let t=0;t<L;t++){let x=0,y=0;for(let i=0;i<H;i++)x+=a>>(Math.floor((2*i*L+2*t+1)/(2*H))%L)&1;for(let i=0;i<G;i++)y+=b>>(Math.floor((2*i*L+2*t+1)/(2*G))%L)&1;prod+=x*y;na+=x;nb+=y}
 if(prod!==count||na*G!==sa||nb*H!==sb)throw Error("fold");
 const diff=Math.abs(count*D-sa*sb),bound=Math.min(H,runs(a,L))*Math.min(G,runs(b,L));
 if(4*diff>bound*L*L*G*H)throw Error("bound");if(bound&&4*diff===bound*L*L*G*H)sharp++;checks++;
}
console.log({checks,sharp});
const lcm=(a,b)=>a/gcd(a,b)*b;
function core(E){let D=1;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)D=lcm(D,7*(E[j]-E[i]));let points=new Set([0,D]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let d=E[j]-E[i];for(let z=0;z<=7*d;z++)if(z%7===0||z%7===1||z%7===6)points.add(z*D/(7*d))}let s=[...points].sort((a,b)=>a-b),A=[];for(let j=0;j<s.length-1;j++){let x=s[j]+s[j+1],m=2*D,ph=E.map(e=>(e*x)%m).sort((a,b)=>a-b),gap=Math.max(m+ph[0]-ph.at(-1),...ph.slice(1).map((v,i)=>v-ph[i]));if(7*gap>m){if(A.at(-1)?.[1]===s[j])A.at(-1)[1]=s[j+1];else A.push([s[j],s[j+1]])}}return {D,A}}
let {D,A}=core(Array.from({length:12},(_,i)=>i)),B=[[D/14,13*D/14]],G=31,H=37;
const periods=(L,h)=>L.flatMap(([a,b])=>Array.from({length:h},(_,j)=>[(a+j*D)*(G*H/h),(b+j*D)*(G*H/h)]));
let aa=periods(A,G),bb=periods(B,H);let s=0;for(let [a,b] of aa)for(let [c,d] of bb)s+=Math.max(0,Math.min(b,d)-Math.max(a,c));
let den=D*G*H,ag=A.reduce((t,[a,b])=>t+b-a,0),bg=B[0][1]-B[0][0],rational=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g};
if(rational(s,den)!=="13602052/27820485"||rational(ag,D)!=="13823/24255")throw Error("physical census");
console.log({D,A,marginal:rational(ag,D),joint:rational(s,den)});
~~~
Cross-reference: [the preceding S86b folded cover recovery](https://github.com/eliottcassidy2000/each-problem/commit/ca51d303d3c5348e8a2579ea147f445a40c9eafe) folds long gap starts under finite shifts; here CRT retains one shared continuous phase, and reduces the *joint* witness measure rather than recovering the dense set by intersection. This distinction is analogous to [the marked covariance bank](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/metagraph_covariance_fold_and_reciprocity_20261203/README.md) and [LRC clock proof map](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/00-navigation/LRC14-PROOF-MAP.md). It is not an assertion that a covariance alone closes every arbitrary runner bank.
