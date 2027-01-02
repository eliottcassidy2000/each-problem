# gK8 cap with an arbitrary five-clock core and independent singleton carriers

Read [S21 actual archive commit](https://github.com/eliottcassidy2000/math/commit/60a5a3a0541c2bfb2ddbdc147a4ba2d7af817819). It explicitly identifies gK8=(10,0,0,1,0,0,10), the same polynomial as our [S20b span-20 replay](https://github.com/eliottcassidy2000/each-problem/commit/d14decda0de056e0a5044de62fe6d7b9545189a4). Credit this original discovery to the archive; the new S20b contribution was the enlarged exact census and convention separation, not the polynomial itself. Here we bound gK8 for a different decorrelated reference model without any classification of the correlated core.

Let m=k-1 be the total number of nonzero clocks, 7<=m<=11. There is a fixed anchor occupying sector 0. An arbitrary bank of at most five nonzero clocks may have any joint sector distribution. The remaining r>=m-5 clocks are independently uniform on the seven sectors, independent of the entire core; e.g. genuine independent singleton carriers in a Haar lift. No independence is assumed inside the core. Write c for the number of sectors missing. Put g(c)=gK8(c)/10. If a new independent uniform clock is inserted, c decreases by one with probability c/7 and stays otherwise. Therefore
```
(T f)(c)=((7-c) f(c)+c f(c-1))/7,  c=0..6
```
where the c=0 second term is zero.

After r such insertions, the expected majorant conditional on the core is (T^r g)(c). Since the core occupies at most 1+m-r sectors, c>=6-m+r. Thus for arbitrary core geometry, the exact worst-state upper envelope is max_{r>=m-5,c>=6-m+r}(T^r g)(c). The independent singleton model always clears the archived target:

| m | minimum independent r | worst conditional majorant | original cap | sufficient Jackson coefficient height |
|---|---:|---:|---:|---:|
| 7 | 2 | 130/490 | 2243/5880 | 354 |
| 8 | 3 | 1270/3430 | 1979/4004 | 380 |
| 9 | 4 | 11050/24010 | 55/91 | 368 |
| 10 | 5 | 90310/168070 | 66/91 | 312 |
| 11 | 6 | 709930/1176490 | 6/7 | 254 |

The worst r equals the minimum in each row. The upper envelope is over arbitrary core state distributions, not a claim that the maximizer is physically attained over time. The bound holds for every possible core distribution subject only to the five-clock constraint. In particular it does not require that the core be consecutive, or that independent carriers increase or decrease the majorant pointwise.

For transfer back to a physical bank, keep the entire actual character system of the retained core and replace each singleton by an independent circle coordinate. Apply [S20c's whole-word Jackson estimate](https://github.com/eliottcassidy2000/each-problem/commit/2f1dd605f61330d581992f12beea4b60dcfb28aa). If the physical scalar and lifted constant-term tests agree for every coefficient vector of stated height with all nonzero entries 7-units, then the error of the bounded statistic g is <=7m eta_N. Choose N by the exact rational distance bound from THM-2145; the displayed heights 2N−2 make the error strictly smaller than the gap. This is a concrete partial multi-carrier closure for an arbitrary core of at most five, assuming the specified low-height exclusions. It leaves larger correlated cores, aliased singleton clocks, and unrestricted LRC untouched.

Exact BigInt replay (all state/row comparisons, rational Jackson ledger):
```js
const caps=[[2243n,5880n],[1979n,4004n],[55n,91n],[66n,91n],[6n,7n]];
const P=1000000n;function eta(N){N=BigInt(N);const C0=N*(2n*N*N+1n)/3n;let s=0n;for(let k=1n;k<=2n*N-3n;k+=2n){let C=k<=N?(4n*N**3n-6n*N*k*k+2n*N+3n*k**3n-3n*k)/6n:((2n*N-k)**3n-(2n*N-k))/6n;s+=C*P/(k*k)}let d=2n*355n**2n*C0*P,n=d/2n-8n*113n**2n*s;return [n,d]}
for(let m=7;m<=11;m++){let p=[10n,0n,0n,1n,0n,0n,10n],D=10n,bestN=0n,bestD=1n,bestR=0;for(let r=1;r<=m;r++){p=p.map((v,c)=>BigInt(7-c)*v+(c?BigInt(c)*p[c-1]:0n));D*=7n;if(r<m-5)continue;let lo=Math.max(0,6-m+r),v=p.slice(lo).reduce((a,b)=>a>b?a:b);if(v*bestD>bestN*D){bestN=v;bestD=D;bestR=r}}let [a,b]=caps[m-7],G=a*bestD-b*bestN,GD=b*bestD;if(G<=0n)throw Error("cap");let N=2;for(;;N++){let [n,d]=eta(N);if(BigInt(7*m)*n*GD<G*d)break}text([m,bestR,String(bestN),String(bestD),N,2*N-2])}
```

## Three crosswalks and peer input

- [Farey neighboring threshold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1963-L1972): an exact positive gap is the currency of a transfer, not a global witness.
- [Final-window exposure/absorption](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31341-L31350): replacing named boundary mechanics by sector counts is legitimate only in the stated independent transition, not for deterministic overtaking walls.
- [Orbit and Hamilton spectrum](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65953-L65962): SCC decomposition is a Markov-state compression only when the physical join law is justified; no implication from low H alone.
- Nemenyi/Hadamard/Euler's low-H SCC compiler uses ordered blocks and exact multiplication; here singleton carriers use an exact seven-state transition instead of multiplication. Euclid's reciprocal simplex versus geometric reinforcement illustrates why independent-draw insertion cannot be substituted into an arbitrary correlated core. The Collatz critical divergence batch distinguishes a Haar-average moment from a worst-cylinder obstruction; here we explicitly maximize over all core states rather than infer a pointwise cap from an average. Atlas fixed-fiber-ledger, residue-tree-precision, height-volume-envelope.

No proof of Gilbreath, Sierpinski minimality or Collatz descent.
