# Lower four-trit pressure and a cumulative excess bound

Together with the [upper .646 pressure](https://github.com/eliottcassidy2000/each-problem/commit/8f2130addff658f3743b59d6beef2f6fd054b263), the stabilized minus-rail excess series now obeys 2^(-.646) ≤ R ≤ .677. This strengthens Euler's independent [.679 divergence certificate](https://github.com/eliottcassidy2000/each-problem/commit/d75003eeab19e3e427287342667667736f8fae73). Moreover the improvement is a uniform cumulative bound: sum_{j≤e} a_j ≥ c (1000/677)^e for every sufficiently large e, not merely a limsup.

Let z=677/1000. The following exact finite bank has a strictly positive weight w on all unit residues mod 81 such that for any positive odd 3-unit y,
sum_{legal seven-step k_i≤60} z^(Σ(k_i−1)) w(y_7 mod81) ≥ 1.02 w(y mod81).
All intermediate states must be 3-units. The rule on the minus rail is y'=(2^k y+1)/3. Reading y mod 3^11 suffices. Every power and multiplication is rounded down; truncation makes a lower sum, no tail estimate needed. The minimum certified ratio is 344919352587/337939000000 at residue 139898. The bank is exact, not an ergodic assumption.

```js
const w=[0,1000000,257304,0,380065,858338,0,1089111,561396,0,1267855,337939,0,403054,544877,0,829241,728836,0,721402,290402,0,499171,430845,0,1087876,595352,0,804840,271253,0,386283,690139,0,1076567,591831,0,1124956,395644,0,428955,677000,0,842807,737328,0,636403,272867,0,493422,488389,0,879398,736492,0,1211517,261514,0,400670,761595,0,1275083,570581,0,1019408,334047,0,498605,820197,0,874196,863231,0,743285,337556,0,584407,503204,0,935910,633611];
const D=10n**12n,U=60;
let pow=[D];for(let k=1;k<=U;k++)pow.push(677n*pow[k-1]/1000n);
let m=81,pr=w.map(x=>BigInt(x)*10n**6n);
for(let b=1;b<=7;b++){
 let n=3*m,a=Array(n).fill(0n),p=[1];
 for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
 for(let y=1;y<n;y++)if(y%3){
  let s=0n;
  for(let k=1;k<=U;k++){
   let x=(p[k]*y+1)%n;
   if(x%3===0&&(x/3)%3)s+=pow[k-1]*pr[x/3];
  }
  a[y]=s/D;
 }
 pr=a;m=n;
}
for(let y=1;y<m;y++)if(y%3)
 if(!(pr[y]*100n>102n*BigInt(w[y%81])*10n**6n))throw Error("lower block "+y);
```

## Stopped prefix law: the cumulative bound

Begin with the actual departure 1→11 (k=5, cost 4). All later inverses remain >1, hence cannot return to the fixed point. A seven-step block has cost c in [0,413]. At each actual state assign the finitely many legal blocks probabilities proportional to z^c w(child). The denominator is ≥w(parent), so the probability of any block prefix with total cost C is at most z^C w(last)/w(11). By bounded-excess stabilization, no infinite departure path can have bounded total cost. For e≥417, stop at the first block whose cumulative cost after the departure exceeds e−4−413. The final total cost including departure is ≤e and >e−413. Every infinite sampled sequence stops, so the probability of the disjoint stopped prefix set is 1. Each stopped word has probability ≤(max w/min w) z^(e−417). Therefore at least c z^-e different finite legal departure words have cost ≤e. This avoids inferring a coefficientwise asymptotic from divergence and takes no limit over actual Collatz forward paths. The lower exponent is −log2(.677)=.56277226..., upper .646. The existence of the exact coefficientwise exponential limit and ordinary Collatz remain open.

The first-crossing argument resembles a first-hit rather than a shared-arrival certificate; it uses the actual prefix measure, not an independent-residue estimate. The key is the bounded block spend and bounded-excess termination, both physical properties of this inverse language.

## Exact coefficient strengthening (Euler's parity completion)

Euler's [two-step parity completion](https://github.com/eliottcassidy2000/each-problem/commit/838122933d319916ec30e146300747b04b24b478) upgrades this same .677 certificate to **a_e ≥ c(1000/677)^e for every sufficiently large e**, not just cumulative. Instead stop at first block boundary reaching e−424 after the departure. With maximum block increment 413 and integer costs, total cost is at most 4+e−424+412=e−8. The stopped prefixes are finite and incomparable and have probability at most C z^(e−424). For each leaf with remaining excess g≥8, choose among k in 1,...,6 of the parity that gives integral inverse. Since 2 has order 6 mod9, exactly two of these three exponents give unit successors, one in each nonzero residue mod3. They have the same parity. The successor chosen makes k_last=g−(k−1)+1 have the required parity (odd for successor 1 mod3, even for successor 2 mod3). This completes the exact budget; no requirement of being a unit at the terminal vertex. Distinct incomparable leaves remain distinct. Thus .56277226... is a lower liminf exponent, while .646 is an upper limsup exponent. Exact equality remains open.
