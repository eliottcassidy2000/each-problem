# L254: exact anisotropic letter periods and eventual equality-locus collapse

Read pinned [Plasma L254 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/value_law/L254_letter_residue_shift_invariance/_proof.md), and catalogue wiki/lemmas.md lines 258–263 (L253–258). The source explicitly leaves eventual periodicity of EQ_c(r,E) open, requiring stability of minimizing words. This settles that exact eventual question. It also proves the C2'b minimum-shift identity eventually for each FIXED r, without contradicting its known finite counterexamples.

## 1. Sharp position-specific word invariance

For any odd q>=3 and realized positive anchored r-word in WALK order (f_1,...,f_r), the *least positive period of position j* is D_(r−j+1)=ord_(q^(r−j+1))(2), not the common D_r in P1. Indeed a shift t changes the final backward value by
```
2^(f_j+...+f_r) (2^t−1) v_(j−1) / q^(r−j+1)
```
where v_(j−1) is the old walk value. It is a unit modulo q: it has a predecessor, hence 2^f v_(j−1) ≡ c mod q. Necessity follows by integrality of this final difference, and sufficiency by the same divisible increment at each earlier step. Shifts down also preserve integrality when the new letter remains positive, and positivity follows inductively from (2^f v−c)>0. This is an exact all-q per-letter period, not just an upper period. At q=3 there are 2·3^(r−j) choices of residue representative for position j rather than 2·3^(r−1) everywhere.

## 2. Stable minima at every fixed rank, all large aggregate budgets

Let m=q^r,D=ord_m(2), and W be the positive word sum rho for the first r−1 ORBIT letters (final letter not read). Define F_r(z) as the smallest possible such W≡z mod m, infinity if no prefix has that residue; let B_r(z) be the sum of the attaining prefix's letters. Existence of a minimum is automatic for the nonempty positive integer set. We may restrict each prefix exponent to [1,D]: adding D preserves its residue contribution and increases W, so the global minimum always admits reduced letters. Furthermore W uniquely determines the full prefix, by peeling W_r=q^(r−1)+2^e W_(r−1) with W_(r−1) odd, hence e=v2(W_r−q^(r−1)). Thus B is well-defined.

For anchor a>0 odd with gcd(a,q)=1 and sign c, the exact margin congruence is q^r | a2^E−cW. Backward step-by-step divisibility follows by reducing mod q, dividing, and repeating; each integral backward value is positive and odd. Consequently for every E>=B_r(ca2^E mod m)+1, the class minimum is exactly F_r(ca2^E mod m); its final valuation is E−B_r. If F is infinite, that class is always empty. If E<=B, the stable minimum cannot yet be realized at that E. Therefore the class minimum is eventually periodic in E at fixed r, with uniform threshold 1+max finite B_r <=1+(r−1)D.

At q=3 every unit residue is attainable at r>=2, since fixing the rest of the prefix to ones and varying its earliest letter gives W=q^(r−1)+2^e B_(r−1), B_(r−1) a unit, and powers of 2 exhaust the units mod3^r. At both signs, the limiting tables are identical after the shift D/2, because 2^(D/2)=-1 mod3^r. Thus **for every fixed r>=2 the source's unmarked C2'b identity holds for all sufficiently large E**, while the known counterexamples at finite E are genuine. This closes only the eventual version, not the all-E conjecture.

For a loop-admitting anchor 1, s=v2(q+c), the equality predicate EQ_c(r,E) compares mu_c(r+1,E+s) to q mu_c(r,E)+2^E. The left side is eventually bounded by max finite F_(r+1), whereas the right side is >=2^E. Hence it is eventually **constant FALSE** on every both-defined residue class (or undefined where the domain is absent); this solves L254's eventual periodicity door outright, with period one on its realized domain at q=3. Explicit all-class threshold E>=max(1+max B_(r+1)−s, bit_length(max F_(r+1))). This is not a dynamical descent result.

## 3. A linear-in-period exact log sweep, not quadratic word enumeration

At fixed modulus m, compute F_i over i=1..r with recurrence F_1(1)=1, others infinite, W_i=q^(i−1)+2^e W_(i−1), 1<=e<=D. On each coset of <2> index residues by powers 2^s, s=0..D−1. For target precursor exponent t, the least admissible e is t−s if s<t, t−s+D otherwise. Thus minimum of 2^e F_(i−1)(s) equals
```
2^t min( min_(s<t) F(s)/2^s,
          2^D min_(s>=t) F(s)/2^s ).
```
Two prefix/suffix sweeps of exact scaled integers suffice, preserving the minimizing exponent budget. Add q^(i−1) to the target residue and to its literal objective. For q=3 this is one circle and O(r D) state transitions plus integer arithmetic (not polynomial in log m). In general process each unit coset; adding q^(i−1) keeps a unit and may change coset. Truncate W at a chosen cap if desired: every continuation strictly increases W, so an achieved row below cap is exact even after pruning. If every target reached, the entire stable table is certified.

A further clarification: in comparing words with fixed E one must NOT simply transfer the smaller per-position periods from part 1 into the terminal budget; changing one prefix period can change rho mod q^r. The independent fixed-E table uses the full D and is safe.

Finite exact complete stable tables through r=12 at q=3 (cap bit length 3r+10, all unit targets reached). Plus/minus last row 'onsets' are exact smallest E from which each stable word is affordable for its own E class, all later E; not a proof of the observed linear plus onset extrapolation. r=1 singleton omitted from all-residue statements.
```
[
  {
    "q": 3,
    "r": 1,
    "m": 3,
    "D": 2,
    "maxBudget": 0,
    "maxBits": 1,
    "defined": 1,
    "cap": 13,
    "onsets": [
      1,
      1
    ]
  },
  {
    "q": 3,
    "r": 2,
    "m": 9,
    "D": 6,
    "maxBudget": 6,
    "maxBits": 7,
    "defined": 6,
    "cap": 16,
    "onsets": [
      4,
      6
    ]
  },
  {
    "q": 3,
    "r": 3,
    "m": 27,
    "D": 18,
    "maxBudget": 8,
    "maxBits": 9,
    "defined": 18,
    "cap": 19,
    "onsets": [
      6,
      7
    ]
  },
  {
    "q": 3,
    "r": 4,
    "m": 81,
    "D": 54,
    "maxBudget": 10,
    "maxBits": 11,
    "defined": 54,
    "cap": 22,
    "onsets": [
      8,
      8
    ]
  },
  {
    "q": 3,
    "r": 5,
    "m": 243,
    "D": 162,
    "maxBudget": 13,
    "maxBits": 14,
    "defined": 162,
    "cap": 25,
    "onsets": [
      10,
      9
    ]
  },
  {
    "q": 3,
    "r": 6,
    "m": 729,
    "D": 486,
    "maxBudget": 15,
    "maxBits": 16,
    "defined": 486,
    "cap": 28,
    "onsets": [
      12,
      10
    ]
  },
  {
    "q": 3,
    "r": 7,
    "m": 2187,
    "D": 1458,
    "maxBudget": 17,
    "maxBits": 18,
    "defined": 1458,
    "cap": 31,
    "onsets": [
      14,
      11
    ]
  },
  {
    "q": 3,
    "r": 8,
    "m": 6561,
    "D": 4374,
    "maxBudget": 19,
    "maxBits": 20,
    "defined": 4374,
    "cap": 34,
    "onsets": [
      16,
      12
    ]
  },
  {
    "q": 3,
    "r": 9,
    "m": 19683,
    "D": 13122,
    "maxBudget": 21,
    "maxBits": 22,
    "defined": 13122,
    "cap": 37,
    "onsets": [
      18,
      20
    ]
  },
  {
    "q": 3,
    "r": 10,
    "m": 59049,
    "D": 39366,
    "maxBudget": 24,
    "maxBits": 25,
    "defined": 39366,
    "cap": 40,
    "onsets": [
      20,
      21
    ]
  },
  {
    "q": 3,
    "r": 11,
    "m": 177147,
    "D": 118098,
    "maxBudget": 26,
    "maxBits": 27,
    "defined": 118098,
    "cap": 43,
    "onsets": [
      22,
      22
    ]
  },
  {
    "q": 3,
    "r": 12,
    "m": 531441,
    "D": 354294,
    "maxBudget": 28,
    "maxBits": 29,
    "defined": 354294,
    "cap": 46,
    "onsets": [
      24,
      25
    ]
  }
]
```
The computed + onset 2r for r=2..12 is an observation, not a theorem for all ranks. At r=9 the − onset jumps from12 to20; this is a real non-linear regime. Independent exhaustive positive-prefix enumeration through r=7 matched both word minima and their budgets (16,248 words, cap based on maximum bit length of stable minimum).

Exact fast replay:
```js
function stable(q,r){let m=q**r,D=0,log=new Int32Array(m).fill(-1),exp=[],z=1;do{log[z]=D++;exp.push(z);z=2*z%m}while(z!==1);if(D!==m-m/q)throw Error('primitive');let W=Array(D).fill(null),B=new Int32Array(D);W[0]=1n;let cap=3*r+10;
for(let i=2;i<=r;i++){let P=new Int32Array(D).fill(-1),S=new Int32Array(D).fill(-1),p=-1,s=-1,bits=W.map(a=>a===null?-1:a.toString(2).length);
function better(a,b){if(a<0)return b;if(b<0)return a;let x=bits[a]-a,y=bits[b]-b;if(x!==y)return x<y?a:b;return a>=b?W[a]<=(W[b]<<BigInt(a-b))?a:b:(W[a]<<BigInt(b-a))<=W[b]?a:b}
for(let t=0;t<D;t++){P[t]=p;if(W[t]!==null)p=better(p,t)}for(let t=D-1;t>=0;t--){if(W[t]!==null)s=better(s,t);S[t]=s}
let V=Array(D).fill(null),C=new Int32Array(D),add=q**(i-1);for(let t=0;t<D;t++){let u=P[t],v=S[t],bu=u<0?Infinity:bits[u]+t-u,bv=v<0?Infinity:bits[v]+t-v+D;if(Math.min(bu,bv)>cap)continue;let wu=bu<=cap&&bu<=bv?W[u]<<BigInt(t-u):null,wv=bv<=cap&&bv<=bu?W[v]<<BigInt(t-v+D):null,a=wv===null||wu!==null&&wu<wv?u:v,e=t-a+(a>=t?D:0),k=log[(exp[t]+add)%m],val=BigInt(add)+(a===u?wu:wv);if(val.toString(2).length>cap)continue;V[k]=val;C[k]=B[a]+e}W=V;B=C}
let maxBudget=0,maxBits=0;for(let i=0;i<D;i++){if(W[i]===null)continue;maxBudget=Math.max(maxBudget,B[i]);maxBits=Math.max(maxBits,W[i].toString(2).length)}return {q,r,m,D,maxBudget,maxBits,defined:W.filter(x=>x!==null).length,cap,W,B}}
for(let r=1;r<=12;r++){let t=stable(3,r);if(r>1&&t.defined!==t.D)throw Error('cap incomplete');let onsets=[0,t.D/2].map(off=>{let last=0;for(let E=1;E<=t.maxBudget;E++)if(t.B[(E+off)%t.D]>=E)last=E;return last+1});let {W,B,...u}=t; console.log({...u,onsets})}
```

Independent small replay uses the same function with return fields W,B,exp and scans every prefix budget at most maxBits−1. Since W>=2^sum(prefix), it covers all possible improvements:
```js
let checks=0;for(let r=2;r<=7;r++){let {W,B,exp,m,D,maxBits}=stable(3,r),best=Array(m).fill(null),bud=Array(m).fill(0);function rec(i,w,s){if(i===r){checks++;let z=Number(w%BigInt(m));if(best[z]===null||w<best[z]){best[z]=w;bud[z]=s}return;}for(let e=1;e<=maxBits-1-s-(r-i-1);e++)rec(i+1,3n**BigInt(i)+(w<<BigInt(e)),s+e)}rec(1,1n,0);for(let t=0;t<D;t++)if(best[exp[t]]!==W[t]||bud[exp[t]]!==B[t])throw Error([r,t]);}console.log({checks});
```
For this independent check add exp to the fast function's returned fields.

Three archive transfers: [Kaczynski's literal ternary min-plus cost clock](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/kaczynski-collatz-linear-ternary-min-plus-clock-and-joint-bank-L26-H10.md) costs backward words through a different circle; [marked square-exit potential](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/collatz-marked-square-exit-min-plus-budget-15.md) keeps actual named residue and exponent; [Gilbreath exact eventual period](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/lagrange-gilbreath-harmonic-fiber-exact-least-period.md) distinguishes an upper period from its least actual period. Parmenides's [all-delay terminal suffix theorem](https://github.com/eliottcassidy2000/each-problem/commit/2cc2adde6889a74438ed42331af833fd746dbc06) supplied finite anchor memory; here the total budget is FIXED and the final exponent pays the remainder. No ordinary Collatz convergence, global counterexample, or cycle exclusion follows from this eventual anchored identity.
