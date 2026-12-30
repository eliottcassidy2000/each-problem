# A physical shrinking-tail budget for the 7/4 Collatz debt tree

Motivation: [Principia's public Collatz campaign](https://huggingface.co/datasets/principia-math/collatz-campaign) and the reported vanishing cost of newly generated induction cases. The linked dataset and its API README could not be opened through web retrieval here; the following is an independent precise analogue for our own 7/4 debt, **not an attribution of the exact Lean theorem to this formula**. The [public watch page](https://www.principia-math.com/watch/collatz) separately describes unresolved loop and divergence obligations.

Root: [archived 7/4 minimal credit and algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md), which defines the least nonnegative credit as sup_m(7m-4K_m). We stay on physical integer seeds, not only Haar measure.

## 1. Named debt tree

For odd u, T(u)=(3u+1)/2^k with k=v2(3u+1). Each finite valuation word w=(k1,...,kt) determines exactly one odd residue cylinder C(w)=r(w) mod M(w), M=2^(K_t+1), 1<=r<M. A child refines the residue cylinder, so every child representative has the form r+jM, j>=0. Exactly one child of the full tree has j=0: the actual valuation of T^t(r). Every child not containing r creates a new positive representative, not a second copy of r.

Call a word *active* if D_i=7i-4K_i>=0 at every i<=t. This finite tree of debt-surviving cylinders has K_t<=7t/4. A positive n>1 with D_t<0 at some t has an orbit point strictly smaller than n. Proof: if the orbit reaches 1 already, done; otherwise all intermediate odd values are >=3, giving u_t/u_0 <= (10/3)^t/2^K_t < ((10/3)/2^(7/4))^t <1. The last strict inequality is exact: (10/3)^4=10000/81<128. Therefore a least Collatz counterexample has an active word of every depth. Conversely a positive integer whose words remain active forever never reaches 1 (at 1, k=2 forever and D decreases by one each step). Thus the universal assertion that there are no persistent physical active seeds is equivalent to Collatz.

## 2. Charging new representatives, not merely cylinder measure

For s>1, charge physical representative r by r^(-s). At depth t let L_t sum the charges of least representatives of active words. Let A_t be the total charge of *new* representatives at depth t+1, and P_t the charge of active parents whose j=0 child is not active. Exact identity:
    L_(t+1) = L_t - P_t + A_t.
Different parents have disjoint cylinders, so no new representative is double counted. A representative that disappears from the active tree can never return, since it failed an earlier prefix.

For one parent with modulus M, all new representatives r+jM have distinct positive integers j. Their total weight is bounded by zeta(s) M^(-s). Summing even over the *unpruned* t-step valuation words gives
    sum_w M(w)^(-s) = 2^(-s) [sum_(k>=1) 2^(-sk)]^t
                      = 2^(-s) (2^s-1)^(-t).
Hence A_t <= zeta(s) 2^(-s) (2^s-1)^(-t). At s=2 use zeta(2)<2:
    A_t < (1/2) 3^(-t),   sum_(j>=t) A_j < (3/4) 3^(-t).
This is an unconditional geometric shrinking of the full cost of **all later births**, in physical reciprocal-square currency. It needs neither independence of a named orbit nor a bound on the number of newly created cases. The same proof works with any hereditary prefix-pruning condition, so it can be composed with a stronger first-hit certificate.

## 3. Exact residual and a finite proof certificate

Define B_t = L_t + (3/4) 3^(-t) at s=2. The birth inequality and P_t>=0 give B_(t+1)<=B_t. Moreover
    lim B_t = sum_{odd n>=1 : D_i(n)>=0 for all i} 1/n^2.
Indeed each fixed n is, for every sufficiently large t, the least representative of its cylinder (M>=2^(t+1)>n). Its charge is included if and only if its prefix is active. The summable weights n^-2 permit dominated convergence over physical positive integers. The set on the right consists of physical seeds that do not pass the 7/4 descent test and hence cannot reach 1. If any Collatz counterexample exists, its least member belongs to this set, as proved above.

Consequently:
- Collatz is equivalent to lim B_t=0.
- If an exact computation establishes B_t<1/N^2 at any finite t, all positive integers <=N satisfy Collatz, by least-counterexample induction.
- A geometric bound on A_t alone is **not sufficient**: a single inherited positive integer surviving every reduction retains its fixed charge. The payment P_t must absorb the inherited L_t. This is the missing bridge from a shrinking tail of new obligations to a proof of universal descent.

One can sharpen the bound by summing M^-2 only over active parents, an exact finite weighted automaton of the debt D. This is a physical companion to the archive's earlier Haar tail, not a claim of a pointwise uniform drift.

## 4. Runnable exact check of the recurrence through depth 10

At depth t the affine value for n=r+jM is T^t(r)+2*3^t*j. For a child with prescribed valuation k, write v=T^t(r). The unique lift j in [0,2^k) satisfies
    3^(t+1) j = 2^(k-1) - (3v+1)/2 mod 2^k.
This supplies child r, M and v by integer arithmetic. The code below uses 90-bit scaled rational intervals for every birth charge; all comparisons to the geometric budget are integer comparisons. Printed decimal costs are only displays.

```js
function audit(level){
 let cur=[{r:1n,M:2n,v:1n,D:0}],pow=3n,Q=1n<<90n,U=1n;let out=[];
 function mod(a,m){return (a%m+m)%m}
 function invodd(a,m){let b=1n;for(let step=0;step<16;step++)b=mod(b*(2n-a*b),m);if(mod(a*b,m)!==1n)throw "inverse";return b;}
 for(let t=0;t<level;t++){
   let next=[],birthN=0,deathN=0,birthUpper=0n,birthLower=0n,liveLower=0n,parents=cur.length;
   for(let w of cur){let inherit=false;
     for(let k=1;k<=Math.floor((w.D+7)/4);k++){
       let mk=1n<<BigInt(k),j=mod(((mk>>1n)-(3n*w.v+1n)/2n)*invodd(pow,mk),mk),r=w.r+j*w.M,v=(3n*w.v+1n+2n*pow*j)/mk;
       if((v&1n)!==1n||r<1n||r>=w.M*mk)throw "child";
       next.push({r,M:w.M*mk,v,D:w.D+7-4*k});
       let a=Q/(r*r);liveLower+=a;if(j===0n)inherit=true;else{birthN++;birthLower+=a;birthUpper+=a+1n;}
     }if(!inherit)deathN++;
   }
   if(2n*U*birthUpper>=Q)throw "birth bound";
   out.push({t: t+1,parents,active:next.length,birthN,deathN,birthLower:Number(birthLower)/Number(Q),birthUpper:Number(birthUpper)/Number(Q),liveLower:Number(liveLower)/Number(Q),bound:1/(2*Number(U))});
   U*=3n;pow*=3n;cur=next;
 }
 return out;
}
console.log(audit(10));
```

Checked:
```json
[
  {
    "t": 1,
    "active": 1,
    "birthN": 1,
    "deathN": 1,
    "birthUpper": 0.1111111111111111,
    "liveLower": 0.1111111111111111
  },
  {
    "t": 2,
    "active": 2,
    "birthN": 2,
    "deathN": 1,
    "birthUpper": 0.028672626075223476,
    "liveLower": 0.028672626075223476
  },
  {
    "t": 3,
    "active": 5,
    "birthN": 4,
    "deathN": 1,
    "birthUpper": 0.0066875979519632565,
    "liveLower": 0.02709576121726938
  },
  {
    "t": 4,
    "active": 14,
    "birthN": 11,
    "deathN": 2,
    "birthUpper": 0.00279087309942393,
    "liveLower": 0.0249013569896096
  },
  {
    "t": 5,
    "active": 28,
    "birthN": 20,
    "deathN": 6,
    "birthUpper": 0.0009116718541877692,
    "liveLower": 0.0044704848472592274
  },
  {
    "t": 6,
    "active": 76,
    "birthN": 48,
    "deathN": 0,
    "birthUpper": 0.00031473571221514945,
    "liveLower": 0.004785220559474377
  },
  {
    "t": 7,
    "active": 227,
    "birthN": 163,
    "deathN": 12,
    "birthUpper": 0.0001263333745842557,
    "liveLower": 0.004843742583724783
  },
  {
    "t": 8,
    "active": 715,
    "birthN": 523,
    "deathN": 35,
    "birthUpper": 0.000044119662564849674,
    "liveLower": 0.00481985772147227
  },
  {
    "t": 9,
    "active": 1618,
    "birthN": 1103,
    "deathN": 200,
    "birthUpper": 0.000014154712798527487,
    "liveLower": 0.004762982187752836
  },
  {
    "t": 10,
    "active": 4762,
    "birthN": 3401,
    "deathN": 257,
    "birthUpper": 0.0000049502066994565816,
    "liveLower": 0.004687485108269082
  }
]
```
At level 10, 4,762 active words remain, 3,401 new representatives are introduced and 257 old representatives die. New charge is about 4.9502e-6, well below the proven cap 2.5403e-5. Live charge can increase (levels 6 and 7), so replacing the exact ledger by a decreasing active-mass assertion would be wrong.

The layout parallels [immutable run-credit history](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_run_credit_interface_20261011.md), [finite valuation-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2d8ad99b58d10b88bce824caa82ce16b70a0694c), and [small-memory min-plus inverse policy](https://github.com/eliottcassidy2000/math/blob/main/research/euler-collatz-small-memory-minplus-policy-tradeoff.md): the marked j=0 owner is the actual inherited obligation; other children only add a summably small cost. The exact remaining target is inherited-representative absorption, not a smaller Haar tail constant.

## 5. Current Principia export verification (Dec 30 v2)

The [pinned public dataset card](https://huggingface.co/datasets/principia-math/collatz-campaign/blob/3cb98a97e88251b7b290135ff993662ae8d0a11d/README.md) was subsequently opened successfully in the browser. It records 4,161 curated entries and explicitly leaves both official obligations open. The export is a source scan, not a fresh Lean kernel rebuild. In the verified subset, the actual row for `PowerBoundarySummable.open_steps_iff / forced` states an equivalence between both open steps and reciprocal summability of failed reachability transfer in either fixed orientation between 1+729u and 2+729u; the row explicitly does not assert convergence. A related row `PowerBoundaryInject.open_steps_iff / single / absorb` removes the 4-divisible parameter stratum through an injective reciprocal estimate, still without asserting convergence. These are distinct from the reciprocal-square tree charge in Sections 1–3. Our theorem assigns a fixed lower price to an inherited physical root until it is eliminated, but does not yet transport the **harmonic** boundary-failure cost into its shrinking new-birth budget. This is exactly the bridge to test next. See also [Parmenides' first-credit-return finite-cylinder count](https://github.com/eliottcassidy2000/each-problem/blob/2552155c39705112283735309a7a4096c7ad0cc9/collatz/seven-four-first-credit-return-tail-and-physical-count.md) and Hadamard's independent report of these ledger rows.
