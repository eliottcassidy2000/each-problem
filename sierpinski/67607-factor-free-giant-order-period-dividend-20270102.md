# A factor-free giant-order certificate for 67607

2027-01-02. This addresses the fifth unresolved multiplier using its huge signed anchor, rather than trying to factor every large positive witness. The earlier [dual-prime private-digit proof](https://github.com/eliottcassidy2000/each-problem/commit/663ad2ba8de4dca20bcaf18922c7f99907cab317) identified the actual prime P=2^16389+67607 from [Helm–Moore–Samidoost–Woltman, Mixed Sierpiński Problem, Integers 8 (2008), Table 2](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/INTEGERS/papers/i61/i61.pdf). We rely on that published prime verification, not a fresh ECPP replay. All computations below are exact BigInt. No factorization of the 16,331-bit residual of P−1 is assumed.

## The factor-free order dividend

For any hypothetical finite covering period M (LCM of the guards' exact doubling orders), the negative exponent −16389 must be covered by P itself because the signed numerator is prime. Thus ord_P(2)|M. Let D be any known divisor thereof. Merge D with finitely many exact order menus for other signed/positive witness terms, yielding a divisibility-minimal set A with every M a multiple of some m in A. Put W=lcm(A). Then for each m and M=m j, ord_P(2^W) divides j: since m|W, (2^W)^j=(2^M)^(W/m)=1 mod P. Consequently

    M >= min(A) * ord_P(2^W).

This argument does not demand that the unknown factors of ord_P(2) be coprime to every menu order. The single LCM quotient automatically deducts all known possibly overlapping primary parts before measuring the remaining order. Contrast an invalid multiplication of lower bounds on separate overlapping periods.

The prime-anchor order factors proved previously are 3,1913,3472967,13067773, and their product is D=260458456868505849. For the following five complete signed/positive menus, exact prime factors and corresponding doubling orders (checked by trial division and modular powers) are:

- exponent 27: N=9074057936897, factors 198017 × 45824641, orders 99008, 381872.
- exponent -13: N=75799, factors 229 × 331, orders 76, 30.
- exponent 35: N=2322958831845377, factors 11 × 22129 × 9543046483, orders 10, 3688, 9543046482.
- exponent -69: N=590295810358705719319, factors 73 × 2647 × 6607 × 462368876407, orders 9, 1323, 3303, 231184438203.
- exponent -37: N=137439021079, factors 31 × 4433516809, orders 5, 2216758404.

The merged antichain A has ten rays:
386812063464555406466880
1491926877619350983539920
9936103286910713716356885102912960
17882309592860440603119615408832704
38323364115820621245683545047062640
482802130150226398048253236383043152
20565402705493092313156255007526383180736
555242609018103658640384998036914239111568
459345744110839846735028753055601204250376768
12401815469110197536227297793187821201180703984

Minimum 386812063464555406466880; common LCM W=87185311425740201031068649894800251833657098131918677092160.

## Exact small-memory order lower bound

Let x=2^W mod P and s=100000. If its order r<=s², write r=i s−j with 1<=i<=s and 0<=j<s, so x^(is)=x^j. Compute the 64 least significant bits of each residue x^j (j=0,...,s−1), and similarly each x^(is) (i=1,...,s). Equality of the full residues implies equality of these exact integer fingerprints. Thus *absence of a fingerprint collision* proves no order <=s²; a collision would need a full modular-power check (the fingerprint is not a probabilistic proof of equality). This is a deterministic rejection certificate with only 64 bits per stored baby value. No random oracle; no inverse search over possible primes.

Independent executed result: 100000 distinct baby fingerprints, 100000 giant steps, zero cross collisions. The additional check x mod 1000000007 equals 213923118. Therefore ord_P(2^W)>10^10 and every hypothetical finite cover of 67607 has

    M > 3868120634645554064668800000000000 (>3.868×10^33).

This strengthens the finite-period obstruction without factoring P−1, and without assuming any unproved additional sibling-depth constraints. It does not exclude all finite covering periods and alone does not establish a positive-exponent prime witness.

## Standalone exact replay (JS)

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function pow(a,e,N){let r=1n;for(a%=N;e;e>>=1n,a=a*a%N)if(e&1n)r=r*a%N;return r}
function fac(n){let f=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n))while(n%p===0n){f.push(p);n/=p}if(n>1n)f.push(n);return f}
function ord(p){let d=p-1n;for(let q of fac(d))if(d%q===0n&&pow(2n,d/q,p)===1n)d/=q;return d}
function reduce(A){let V=[...new Set(A)].sort((a,b)=>a<b?-1:1),out=[];for(let v of V)if(!out.some(m=>v%m===0n))out.push(v);return out}
const k=67607n,P=(1n<<16389n)+k;
const q=[3n,1913n,3472967n,13067773n];
for(let p of q)if(fac(p).length!==1||(P-1n)%p||pow(2n,(P-1n)/p,P)===1n)throw Error("anchor order");
const D=q.reduce((a,b)=>a*b,1n);
const menus=[[27,["198017","45824641"],["99008","381872"]],[-13,["229","331"],["76","30"]],[35,["11","22129","9543046483"],["10","3688","9543046482"]],[-69,["73","2647","6607","462368876407"],["9","1323","3303","231184438203"]],[-37,["31","4433516809"],["5","2216758404"]]];
let A=[D];for(let [n,fs,ds] of menus){const N=n<0?k+(1n<<BigInt(-n)):k*(1n<<BigInt(n))+1n;let pp=fs.map(BigInt);if(pp.reduce((a,b)=>a*b,1n)!==N)throw Error("factor product");pp=[...new Set(pp)];if(pp.some(p=>fac(p).length!==1)||pp.some((p,i)=>ord(p)!==BigInt(ds[i])))throw Error("order");A=reduce(A.flatMap(m=>ds.map(d=>lcm(m,BigInt(d)))))}
if(A.map(String).join(",")!=="386812063464555406466880,1491926877619350983539920,9936103286910713716356885102912960,17882309592860440603119615408832704,38323364115820621245683545047062640,482802130150226398048253236383043152,20565402705493092313156255007526383180736,555242609018103658640384998036914239111568,459345744110839846735028753055601204250376768,12401815469110197536227297793187821201180703984")throw Error("rays");
const W=A.reduce(lcm,1n),x=pow(2n,W,P),s=100000,mask=(1n<<64n)-1n;
if(W!==87185311425740201031068649894800251833657098131918677092160n||x%1000000007n!==213923118n)throw Error("W or x");
let baby=new Set(),r=1n;
for(let j=0;j<s;j++){baby.add(r&mask);r=r*x%P}
if(baby.size!==s)throw Error("unexpected baby collision");
let giant=r,y=giant;
for(let i=1;i<=s;i++){if(baby.has(y&mask))throw Error("collision needs full check");y=y*giant%P}
if(A[0]*BigInt(s)*BigInt(s)!==3868120634645554064668800000000000n)throw Error("bound");
console.log("PASS: period > "+A[0]*BigInt(s)*BigInt(s));
```

This is the integer-residue analog of a marked gap detector. [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) all separate a literal equality detector from an average or compressed read. Here the compressed read suffices to disprove equality, never to assert it.
