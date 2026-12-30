# Sparse minus-rail affine coalescence: relation-state compression and an infinite-mean clock barrier

The [negative basin reduction](https://github.com/eliottcassidy2000/each-problem/commit/54026d485e50918b5eed076432cb944a769af30d) converts chronological smooth dense tolls into first hits of 1 by T_-(x)=(3x-1)/2 on odd x and x/2 on even x, starting x_m=(3^m+1)/4 for odd m. The [expanded sparse basin census and three-way certificate](https://github.com/eliottcassidy2000/each-problem/commit/2d41d589bf530a26693dc7d95d13401d0ae2d889) exhibits adjacent exponent families. Here the exact symbolic adjacent relation gives a compressed stochastic register, rather than another exponential enumeration of exponent residues.

## 1. Two-dimensional affine relation walk

Start X=x_m, Y=x_(m+2)=9X-2. At each simultaneous shortcut step retain the relation Y=3^d X+c with d>=0, swapping the labels if necessary to keep this orientation; d is the absolute signed exponent gap. Once (d,c)=(0,0) is reached the two paths have identically equal affine formulas on the entire cylinder and stay together. We call this the *affine* join (an accidental equality at just one finite X is a separate question).

On Haar-uniform odd X in Z_2, after a finite revealed parity prefix the current X (even if labels swapped) is uniform Z_2: the shortcut is a bijection on each parity cylinder after division by 2, with odd coefficient, and swapping with 3^d X+c is an odd-affine bijection. Thus at each step the current X parity is one fair unseen bit, **not two independent parity bits** for the two sites. If c is even, both parities are the same and the transitions with probability 1/2 each are
    (d,c/2), (d,(3c+3^d-1)/2).
If c odd, the opposite-parity transitions are
    (d+1,(3c-1)/2),
    (d-1,(c+3^(d-1))/2) for d>0,
or when d=0 the second state is (1,(-3c-1)/2) with labels swapped.
These follow by substituting the two actual shortcut formulas in Y=3^d X+c.
The first step from (2,-2) is forced odd, since the sparse seeds are odd; its output is (2,1). Subsequent bits are fair.

For positive odd exponent residues, the same exact cylinder counts hold at depth r. Indeed ord_(2^(r+2))(3)=2^r by LTE and the odd exponents run through the residues 3 mod 8, so X=(3^m+1)/4 covers every odd residue mod 2^r bijectively. No continuous result is silently identified with convergence of any specified positive integer.

## 2. Depth 30 exact density and compression

Accumulate integer masses at identical (d,c), merge permanently joined mass, and double it at each further step. The exact absorbed count at depth r has denominator 2^(r-1) among odd exponents. At depth 30 there are 1,851,500 surviving relation states, rather than 2^29 exponent residues, and the absorbed count is
    82,597,173 / 536,870,912 = 0.15384922362864017.
Thus over 15.38 percent of odd exponent classes have an exact affine adjacent join by 30 steps. All these classes lift indefinitely in exponent to the same symbolic affine identity (although their common downstream basin can vary along that progression). The calculation agrees with the independent direct residue census through depth 22.

| depth | surviving states | new first joins | cumulative joined classes |
|---:|---:|---:|---:|
| 21 | 29764 | 4908 | 124930 |
| 22 | 47064 | 9369 | 259229 |
| 23 | 74339 | 17979 | 536437 |
| 24 | 117408 | 34552 | 1107426 |
| 25 | 185522 | 66458 | 2281310 |
| 26 | 293529 | 128178 | 4690798 |
| 27 | 464369 | 247505 | 9629101 |
| 28 | 734937 | 478626 | 19736828 |
| 29 | 1165868 | 926784 | 40400440 |
| 30 | 1851500 | 1796293 | 82597173 |

The first join is at depth seven, class m=61 mod128; the words 1101100 and 1000001 give outputs (81X-85)/128 and (9(9X-2)-67)/128. The relation-state recurrence reads this equality directly.

## 3. The hidden exponent clock is recurrent and has infinite mean first synchrony

At times c is odd, the parities disagree; these are the **mismatch times**. The d-coordinate at successive mismatches is exactly reflected simple symmetric random walk on the nonnegative integers, moving by ±1 when d>0 and from zero to one when d=0 (unless already absorbed).

We must prove the next mismatch occurs almost surely rather than assume a renewal clock. While d>=1 is fixed, let v=v_2(3^d-1), which is a finite positive integer. For even c with v_2(c)<v, both updates reduce its valuation by exactly one. If v_2(c)=v, the even update reduces it by one. If v_2(c)>v (including c=0, valuation infinity), the odd update resets its valuation to v-1. Thus from any even c there is probability >=1/2 to reach valuation below v after one step (or it is already below), and within at most v more steps it becomes odd. Repeating this fixed-length trial gives a geometric waiting-tail bound, with parameter depending on d but independent of c. At d=0 and c!=0, both same-parity maps simply divide the 2-valuation by one, so a mismatch occurs after finitely many steps. Conditional on reaching a mismatch, the next fair bit therefore gives an unbiased walk step.

Consequently the unabsorbed affine pair reaches equal leading exponent d=0 almost surely, and revisits it infinitely often on nonabsorbed trajectories. This does **not** assert that c=0 at any such visit. The offset is the missing register.

Moreover the expected first affine join time is infinite (as an extended random variable), regardless of whether the eventual absorption probability is one. Start the mismatch walk at d=2. Its first hit of zero requires a random-walk hitting time tau, and any affine join must wait at least tau physical steps (actually at least one forced initial step plus tau). The reflection principle for an ordinary symmetric walk S_N starting at zero gives
    P(tau>N)=P(-1<=S_N<=2).
Thus for physical depth N+1,
    P(no affine join by N+1) >= P(tau>N)
      ~ 2 sqrt(2/(pi N)).
The same inequality follows by noting there can be at most N mismatches during N subsequent physical steps. Summing this lower tail proves the infinite mean, and gives a genuinely polynomial obstruction to treating the symbolic coalescence probability as an exponential saturation process. It does not imply infinite expected first-hit time of the sparse integer basin or any positive-orbit divergence.

## 4. Runnable exact recurrence

```js
function chain(N,cap=2e6){let M=new Map([[2,new Map([[1,1]])]]),H=0,powers=[1];for(let i=1;i<=N+2;i++)powers.push(3*powers.at(-1));let hist=[];for(let r=2;r<=N;r++){let next=new Map(),hit=0;function add(d,c,w){if(!Number.isSafeInteger(c))throw Error("overflow");if(d===0&&c===0){hit+=w;return}let m=next.get(d);if(!m){m=new Map;next.set(d,m)}m.set(c,(m.get(c)||0)+w)}for(let [d,mp] of M)for(let [c,w] of mp){let a=powers[d];if(c%2===0){add(d,c/2,w);add(d,(3*c+a-1)/2,w)}else{add(d+1,(3*c-1)/2,w);if(d>0)add(d-1,(c+powers[d-1])/2,w);else add(1,(-3*c-1)/2,w)}}H=2*H+hit;let states=[...next.values()].reduce((a,m)=>a+m.size,0);hist.push({r,states,hit,sum:H,density:H/2**(r-1)});if(r%5===0||r>=20)notify(hist.at(-1));if(states>cap)return {hist,full:false};M=next}return{hist,full:true}}
const out=chain(30);
if(!out.full||out.hist.at(-1).sum!==82597173||out.hist.at(-1).states!==1851500)throw Error("certificate");
```

At the stated depth all state coordinates and integer counts are exactly represented; the code checks safe integer offsets and the denominator is at most 2^29. Extending the depth beyond Number precision requires BigInt rather than removing that check.

## Historical links

- [Nine-digit negative shadow policy](https://github.com/eliottcassidy2000/math/commit/84e232fc2a3a7b8a2828325d0dea21920ac39319): the residue carry policy genuinely retains state across inverse steps; here the minimal relation state is a pair of clocks rather than a single root residue.
- [Dense null exceptional negative root Cantor sets](https://github.com/eliottcassidy2000/math/commit/ef315cb4e6246da6c834d0dc914dacb730d06b46): finite-density cylinders and individual integer roots are distinct; this theorem uses Haar measure in a different prime-adic space.
- [Affine period-nine tie rails](https://github.com/eliottcassidy2000/math/commit/79187ce5de4be4cbd6bd042e182bffebf2a9bfc2): exact affine progressions require equality of both slope and intercept, precisely why parity-only synchrony here is not an affine join.

The clock recurrence, 30-step counts, and infinite-mean lower tail are proved. Ultimate affine absorption probability and classification of the minus basins remain unresolved, as does deterministic ordinary Collatz.