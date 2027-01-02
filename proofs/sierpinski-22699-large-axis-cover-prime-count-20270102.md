# Sierpiński 22699: from axis vetoes to a ten-million-prime covering obstruction

2027-01-02, Cauchy. This extends [the factor-free saturation certificate](https://github.com/eliottcassidy2000/each-problem/commit/3c139504af609c236abe8dd2fbe949f6e91fc84f) and [Hadamard's ten-axis reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798884780053719). It is a theorem about finite covering systems of prime divisors, not primality of a term or unrestricted Sierpiński minimality.

Let N_n=22699·2^n+1, and let U={2,3,5,7,13,31,41,83,113,293,307,607,132511,854083,3496081}. Including 2 and 5 does not weaken the argument. An axis of a prime divisor p is a prime divisor of ord_p(2). A finite prime covering has every n≥1 in at least one of the residue classes n≡a_p mod ord_p(2).

**Theorem.** Any finite prime covering of N_n with all order axes in U∪{q}, where q is a prime outside U, has q≥10,000,019 and at least q distinct covering primes (hence at least 10,000,019). Its largest prime is at least 2q²+1≥200,000,760,000,723. More generally, if the cover's axes outside U all exceed 10^7, it needs at least 10,000,019 distinct primes with an outside axis, even when there is more than one outside axis.

## 1. Exact whole-row veto

The literal factorization N_550=4157·P·R holds with P=334172700099424286391159109 and R=60221746691617067101942999741911537257632912344938314044156796140557879849790074409021872562532030842107569844078825403855715898691001277329. The previous saturation certificate gives every prime divisor of R an order axis >10^7. No factorization of R is needed.

Trial division certifies 4157 prime. Its base-2 order is 4156=4·1039 (2^2078≡−1 and 2^4≡16 mod 4157). Let T=156739985312096731. The following complete factorizations have direct deterministic certificates:
- T−1=2·3·5·17·67·151·30377908919.
- P−1=4·81·1871·3517·T.
- All small listed prime factors are trial-certified, including 30377908919 by trial through its square root. For both T and P, 2^(p−1)=1 mod p and gcd(2^((p−1)/l)−1,p)=1 for every distinct prime l|p−1. The full-factor Lucas test proves primality and ord_p(2)=p−1. Hence P requires BOTH 1871 and 3517, which are outside U, independently of T.

Consequently, if q≤10^7, only 4157 can cover exponent 550 and it requires q=1039. At exponent 838, the following full-row saturation is a veto even for this q. Define C_m(l)=max{l^a:l^a<m}. Starting at x=2, successively raise modulo m=N_838 to C_m(l) for all l∈U∪{1039}. The final gcd(m,x−1)=1. If a prime divisor had all order axes in that bank, its order would divide the product of those prime powers and the gcd could not be 1. This computation needs no factorization of N_838.

Exact final residue:
9706225134840744136364912666369391022531718008120162955295316934545814494270532167648464050729236662498166486587774842887254788462510886250872132675202122229036084465380559742120185963241568677393838380776152929187300307226492912206642279448091184788682822

Thus every one-axis extension covering must have q>10^7. In that case neither known prime at 550 can be used because 1039,1871,3517 are all ≤10^7 and outside U; every allowed divisor at 550 must involve q. In particular no U-only order can cover 550.

## 2. Lift the marked missing residue to a prime-count tariff

Take any finite prime cover with only U-axes and q outside. Let M be the least common multiple of the periods of all covering classes whose period is q-free (M=1 if there are none). M is coprime to q. Every n=550+Mt with t≥0 remains outside every q-free class: at 550 those classes miss. As t runs over a full block of q consecutive integers, n visits every residue modulo q exactly once. Any single q-dependent prime class covers at most one of these q residues since its period is divisible by q. Hence at least q different primes are necessary, not just q occurrences of an axis. Since each of these primes p has q|p−1 and p odd, they are distinct numbers p≡1 mod 2q. The q-th such number is at least 2q²+1. The least prime above 10^7 is 10000019, verified below.

For the multi-axis version, take M to be the lcm of all U-only periods. The progression 550+Mt avoids all U-only classes. Each remaining order has a prime factor l>10^7 not in U, with gcd(l,M)=1. Each such class has upper relative density at most 1/l≤1/10000019 on that progression. A finite union has density no more than the sum, giving at least 10000019 classes.

This is independent of any particular small choice of nine U-axes: it works for the enlarged bank U itself. In particular, it excludes all such finite covers with fewer than ten million primes or, in the one-new-axis case, all covers using only primes below 200000760000723. It does **not** exclude arbitrary covers with many new small axes, nor does it prove every Sierpiński number has a finite cover.

## Exact replay of the two new computations

The 10-million R saturation is separately replayable in the linked prior proof. The rest is standalone JavaScript:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function pow(a,e,m){let z=1n;while(e){if(e&1n)z=z*a%m;a=a*a%m;e>>=1n}return z}
function prime(p){if(p<2n)return false;for(let j=2n;j*j<=p;j+=j===2n?1n:2n)if(p%j===0n)return false;return true}
function assert(x){if(!x)throw Error("certificate")}
const T=156739985312096731n,P=334172700099424286391159109n,R=60221746691617067101942999741911537257632912344938314044156796140557879849790074409021872562532030842107569844078825403855715898691001277329n;
assert(22699n*(1n<<550n)+1n===4157n*P*R)
assert([2n,3n,5n,17n,67n,151n,30377908919n,1871n,3517n,4157n,1039n].every(prime))
assert(T-1n===2n*3n*5n*17n*67n*151n*30377908919n)
assert(P-1n===4n*81n*1871n*3517n*T)
for (const [p,fs] of [[T,[2n,3n,5n,17n,67n,151n,30377908919n]],[P,[2n,3n,1871n,3517n,T]],[4157n,[2n,1039n]]]){
 assert(pow(2n,p-1n,p)===1n)
 assert(fs.every(l=>gcd(pow(2n,(p-1n)/l,p)-1n,p)===1n))
}
const U=[2n,3n,5n,7n,13n,31n,41n,83n,113n,293n,307n,607n,132511n,854083n,3496081n],m=22699n*(1n<<838n)+1n;
let x=2n;for(const l of [...U,1039n]){let e=1n;while(e*l<m)e*=l;x=pow(x,e,m);assert(gcd(x-1n,m)===1n)}
assert(x===9706225134840744136364912666369391022531718008120162955295316934545814494270532167648464050729236662498166486587774842887254788462510886250872132675202122229036084465380559742120185963241568677393838380776152929187300307226492912206642279448091184788682822n)
let q=10000001n;while(!prime(q))q+=2n;assert(q===10000019n&&2n*q*q+1n===200000760000723n)
console.log("PASS",String(q),String(2n*q*q+1n))
```

The public [FactorDB row 838](https://factordb.com/index.php?query=22699%2A2%5E838%2B1) still shows only the three factors 10663,26307383,555682571 and the composite 237-digit cofactor. That unresolved factorization is bypassed by the whole-row gcd above for q=1039, but remains relevant to unrestricted new-axis search. Archive lenses: [valuation saturation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8), [separated return orders](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The new tariff uses a missing marked fiber, rather than a bound on the number of distinct axes.
