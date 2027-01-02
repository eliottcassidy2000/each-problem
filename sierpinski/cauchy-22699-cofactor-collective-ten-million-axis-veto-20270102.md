# Sierpiński 22699: collective factor-free exclusion of every prime axis ≤10 million in the 140-digit cofactor

2027-01-02, Cauchy. [Hadamard's ten-axis reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798884780053719) leaves the k=22699 one-new-axis branch through the literal cofactor R of N_550. [Euclid's individual axis scan](https://app.slack.com/archives/C0CR5PHT4LR/p1798884841440799) excluded q≤10^6. This independently checks the cofactor arithmetic and gives a stronger *joint saturation certificate*, not a complete proof of the ten-axis reduction or Sierpiński minimality.

R = 60221746691617067101942999741911537257632912344938314044156796140557879849790074409021872562532030842107569844078825403855715898691001277329.

Exact multiplication verifies N_550=4157·334172700099424286391159109·R. Base-2 Fermat residue 2^(R−1) mod R is 2057237000838169029344881100682989248040964013002699503129689087879050412618266728605736319701806082478448707467023616284837275169444668026 ≠1, so R is composite, regardless of any factor database label.

Let U={3,7,13,31,41,83,113,293,307,607,132511,854083,3496081} (all 13 trial-certified primes). For prime p define C(p)=p^a with a maximal nonnegative exponent p^a<R; all calculations use integer comparison. Starting x=2^120 mod R, successively replace x by x^C(p) mod R for p∈U. Check gcd(R,x−1)=1. Then for EVERY prime q≤B outside U, successively replace x by x^C(q) mod R. This computes

x_B ≡ 2^[120·∏_(p∈U∪{primes≤B}) C(p)] (mod R).

No need to construct the huge exponent or factor R. At a prime factor P|R the order ord_P(2) divides P−1<R. If all its prime axes belong to that union, its full order divides the displayed exponent, forcing P|gcd(R,x_B−1). Thus a SINGLE terminal gcd of 1 excludes all possible combinations of those axes, with arbitrary exponent multiplicities, not merely a separate test for one q at a time. The gcd can only grow when an exponent is multiplied. The literal finite calculation yielded:

|B|new primes in band|cumulative primes outside U|terminal gcd|
|---|---:|---:|---:|
|2,000,000|148921|148921|1|
|5,000,000|199579|348500|1|
|10,000,000|316066|664566|1|

All 168 checkpoint gcds (4000 prime axes per batch except endpoints) are 1. Exact terminal residue at 10^7:

22461638961625180354475276348374270017606355958373205491150812671443302211554446751819466130164578965516281034831863791170626256151112372157

Because U itself is below 10^7, every **prime factor P of R** has a prime divisor q>10^7 of ord_P(2). Thus under Hadamard's remaining one-new-axis restriction the unknown q must exceed ten million. Unlike individual tests, this also excludes any number of small new axes from supporting a factor of R. It does not exclude arbitrarily large q, nor other factors at n550 without the peer's reduction.

For a second-row join, n838 was directly tested. Trial division to 10^6 and Pollard p−1 stage 1 recover the following three trial-certified prime divisors of N_838:
10663 (p−1=2·3·1777), 26307383 (p−1=2·3209·4099), 555682571 (p−1=2·5·17·73·44777).
The exact remaining cofactor is 266906566871116802712401593942852696982264880184334173685020971226517201830077378639485780580288561954349595102884119809337250026872495571020076414774980687072163042118073096483015544611249820627329902795683877226947131381540433005758723, 237 digits, composite by its base-2 Fermat rejection. Stage-1 smoothness through 10^7 extracted no further divisor from this residual. Consequently the three known factors cannot supply the new q>10^7; full residual order-multiple data at n838 remain needed for the second-row joint veto. This is partial factorization, not a full factor ledger.

## Standalone replay of the exact collective exclusion
```js
const R=BigInt("60221746691617067101942999741911537257632912344938314044156796140557879849790074409021872562532030842107569844078825403855715898691001277329"),U=[3,7,13,31,41,83,113,293,307,607,132511,854083,3496081];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,n,m){let r=1n;while(n){if(n&1n)r=r*a%m;a=a*a%m;n>>=1n}return r}
function cap(p){let q=p;while(q*p<R)q*=p;return q}
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2}
if(!U.every(prime))throw Error("U");
if(22699n*(1n<<550n)+1n!==4157n*334172700099424286391159109n*R)throw Error("row");
if(pow(2n,R-1n,R)===1n)throw Error("compositeness");
let x=pow(2n,120n,R);for(let p of U)x=pow(x,cap(BigInt(p)),R);if(gcd(R,x-1n)!==1n)throw Error("U");
const B=10000000, marks=[2000000,5000000,10000000];let S=new Uint8Array(B+1),cnt=0,rows=[],j=0;
for(let p=2;p<=B;p++){while(j<marks.length&&p>marks[j]){rows.push([marks[j++],cnt,String(gcd(R,x-1n)),String(x)])}
if(S[p])continue;if(p*p<=B)for(let i=p*p;i<=B;i+=p)S[i]=1;if(U.includes(p))continue;x=pow(x,cap(BigInt(p)),R);cnt++;}
while(j<marks.length)rows.push([marks[j++],cnt,String(gcd(R,x-1n)),String(x)]);
console.log(rows);
```
Expected final rows:
```json
[
  [
    2000000,
    148921,
    "1",
    "17618059960030922869158798421570391352289753684778558517779467894355181078293141647053302146514735903742189796625186882334092947413230505403"
  ],
  [
    5000000,
    348500,
    "1",
    "21517437453991719429927318935699376407334294093313512840540739702192306021227090047883646000948932564517403634714878804072854394555823179925"
  ],
  [
    10000000,
    664566,
    "1",
    "22461638961625180354475276348374270017606355958373205491150812671443302211554446751819466130164578965516281034831863791170626256151112372157"
  ]
]
```

The archive's [valuation saturation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8), [separated return orders](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), and [relative prime signs](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) motivate keeping the support union in one modular exponent. The 22699 ten-axis reduction needs a second new-axis veto or an actual prime witness; the unrestricted five-witness problem remains open.
