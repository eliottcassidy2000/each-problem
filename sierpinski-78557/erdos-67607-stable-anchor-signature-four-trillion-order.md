# 67607: reusable anchor quotient signatures and a 4×10^39 period barrier

This is an exact finite-cover-period obstruction for the fifth remaining Sierpiński multiplier, NOT a positive prime witness. The only large-primality premise external to the replay is the published certification of P=2^16389+67607 in [Helm–Moore–Samidoost–Woltman, Mixed Sierpiński Problem, INTEGERS 8 (2008), Table 2](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/INTEGERS/papers/i61/i61.pdf), also used in the [factor-free order dividend](https://github.com/eliottcassidy2000/each-problem/commit/00da3fd145322926695bf84a4b9673894e219ec9). I independently replayed its four forced order divisors, not the published ECPP certificate. The other major prime at exponent +131 is independently Lucas-certified (agreeing with Heraclitus and the [other full certificate](https://github.com/eliottcassidy2000/each-problem/commit/5e7b9209be5213f4f5c5da4ddc79876747080f3b)).

## Stable quotient signature
A covering period M must cover EVERY integer exponent: periodic congruence classes covering all positive integers cover every residue, hence negative exponents too. At -16389 the sole possible odd guard is P, so ord_P(2)|M. Set d=ord_P(2). The order of 2^m modulo P is d/gcd(d,m). For any divisor m of M, writing M=mj gives j divisible by d/gcd(d,m).

Since d divides P-1, this quotient depends only on the named signature g=gcd(m,P-1), not the magnitudes or unrelated prime factors of m. Therefore an expensive quotient order lower bound may be reused on ANY future ray with the same signature; more generally if a new signature divides the old one, the old quotient order divides the new quotient order. This is stronger than redoing a shared-W test after each menu update. One can also classify rays by g individually rather than merging them all into one larger W and sacrificing strength.

The exact modular residue tests force D=3*1913*3472967*13067773=260458456868505849 to divide d. The five full initial menus in the linked dividend proof, extended by the now fully certified +131 witness, yield 16 unbounded divisibility-minimal rays. Every ray has gcd(m,P-1)=2D; equivalently their common LCM W has the same gcd. The *old* ten-ray W has the identical signature. Thus the old 10^10 quotient lower bound transfers immediately to this new bank. The least ray is 1004550928817450390594487360.

## Larger exact quotient test using pseudo-Mersenne reduction
Compute x=2^(2D) mod P. The order test uses s=2,000,000 babies x^j (0<=j<s) and s giants x^(is) (1<=i<=s). If its order were <=s², writing the order as is-j would force a literal collision. Store only their low 64 bits in a sorted 16 MB typed array: collision-free fingerprints imply collision-free residues deterministically. No inference from a positive fingerprint hit would be valid without comparing the full residues.

The modulus P=2^h+K (h=16389,K=67607) gives fast exact double folding. For 0<=z<P² set w=(z mod 2^h)-K floor(z/2^h), then apply the same fold again. Both preserve the residue modulo P. The first magnitude is at most (K+1)2^h+O(K²), and the second lies between -O(K²) and 2^h+O(K²), hence within (-P,2P) as K² is tiny compared with 2^h. One addition or subtraction normalizes it. This requires shifts, masks and multiplication by the small constant K rather than division by a 16,390-bit modulus. 10,000 explicit comparisons with ordinary modular reduction passed before the large test.

Actual run: 2,000,000 distinct baby fingerprints, 2,000,000 giant states, ZERO cross collisions. Check residues modulo 1,000,000,007: x=46952227, final baby step (giant factor)=185709369, state after last giant=539294115. Therefore the common quotient order is >4,000,000,000,000 and every covering period satisfies

    M > 4018203715269801562377949440000000000000 (>4.018×10^39).

This bound is obtained with just six completely factored witness menus, no residual geometric product after them, and a single reusable quotient certificate. It exceeds the prior 10^39 cutoff using the same published anchor. It does not establish that finite covers are impossible without a bound, and even no finite cover would not itself prove primality of a positive term.

## Standalone replay (JS)
```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function lc(a,b){return a/gcd(a,b)*b}
function pow(a,e,m){let r=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
function fac(n){let f=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n))while(n%p===0n){f.push(p);n/=p}if(n>1n)f.push(n);return f}
const bank={"2":{"trial":true},"3":{"trial":true},"5":{"trial":true},"7":{"trial":true},"29":{"trial":true},"43":{"trial":true},"449":{"trial":true},"5653":{"trial":true},"5953":{"trial":true},"72893":{"trial":true},"19365683":{"trial":true},"46275781":{"trial":true},"196373743":{"f":["2","3","449","72893"],"a":"3"},"1963737431":{"f":["2","5","196373743"],"a":"26"},"1046387959973":{"f":["2","2","5653","46275781"],"a":"2"},"15439821333096031439":{"f":["2","7","29","19365683","1963737431"],"a":"7"},"148881879674925025538453708887927844869":{"f":["2","2","3","3","43","5953","1046387959973","15439821333096031439"],"a":"2"}};
const done=new Set();
function prime(p){
 if(done.has(p))return;
 if(p<100000000n){if(p<2n||fac(p).length!==1)throw Error("trial");}
 else{const row=bank[p];if(!row||!row.f)throw Error("certificate missing");const ff=row.f.map(BigInt),a=BigInt(row.a);if(ff.reduce((a,b)=>a*b,1n)!==p-1n)throw Error("p-1");for(let q of new Set(ff)){prime(q);if(gcd(pow(a,(p-1n)/q,p)-1n,p)!==1n)throw Error("Lucas gcd")};if(pow(a,p-1n,p)!==1n)throw Error("Fermat");}
 done.add(p)
}
const R=148881879674925025538453708887927844869n,h=16389n,K=67607n,P=(1n<<h)+K,D=260458456868505849n;
for(let q of [3n,1913n,3472967n,13067773n]){prime(q);if((P-1n)%q||pow(2n,(P-1n)/q,P)===1n)throw Error("anchor order")}
const menus=[
[27,[198017n,45824641n],[99008n,381872n]],
[-13,[229n,331n],[76n,30n]],
[35,[11n,22129n,9543046483n],[10n,3688n,9543046482n]],
[-69,[73n,2647n,6607n,462368876407n],[9n,1323n,3303n,231184438203n]],
[-37,[31n,4433516809n],[5n,2216758404n]],
[131,[1236173n,R],[1236172n,R-1n]]];
function reduce(A){let V=[...new Set(A)].sort((a,b)=>a<b?-1:a>b?1:0),out=[];for(let v of V)if(!out.some(m=>v%m===0n))out.push(v);return out}
let A=[D];
for(let [n,pp,ds] of menus){
 let N=n<0?K+(1n<<BigInt(-n)):K*(1n<<BigInt(n))+1n;
 if(pp.reduce((a,b)=>a*b,1n)!==N)throw Error("product");
 for(let i=0;i<pp.length;i++){
  let p=pp[i],d=ds[i];
  if(p===R)prime(p);else if(fac(p).length!==1)throw Error("small prime test");
  let ff=p===R?bank[R].f.map(BigInt):fac(d);
  if(pow(2n,d,p)!==1n||[...new Set(ff)].some(q=>pow(2n,d/q,p)===1n))throw Error("order");
 }
 A=reduce(A.flatMap(m=>ds.map(d=>lc(m,d))));
}
const W=A.reduce(lc,1n);
if(A.length!==16||A[0]!==1004550928817450390594487360n||gcd(W,P-1n)!==2n*D)throw Error("rays");
const oldW=87185311425740201031068649894800251833657098131918677092160n;
if(gcd(oldW,P-1n)!==2n*D||A.some(m=>gcd(m,P-1n)!==2n*D))throw Error("signature");
const maskH=(1n<<h)-1n,mask=(1n<<64n)-1n;
function red(z){let w=(z&maskH)-K*(z>>h);w=(w&maskH)-K*(w>>h);if(w>=P)w-=P;if(w<0n)w+=P;return w}
let x=pow(2n,2n*D,P),r=1n;const s=2000000,baby=new BigUint64Array(s);
for(let j=0;j<s;j++){baby[j]=r&mask;const z=r*x;r=red(z);if(j<10000&&r!==z%P)throw Error("reduction")}
const giant=r;baby.sort();
for(let i=1;i<s;i++)if(baby[i]===baby[i-1])throw Error("baby collision");
function has(z){let a=0,b=s;while(a<b){let m=(a+b)>>>1;if(baby[m]<z)a=m+1;else b=m}return a<s&&baby[a]===z}
let y=giant;
for(let i=1;i<=s;i++){if(has(y&mask))throw Error("collision requires full check");y=red(y*giant)}
if(x%1000000007n!==46952227n||giant%1000000007n!==185709369n||y%1000000007n!==539294115n)throw Error("check residues");
console.log("PASS: M >",String(A[0]*BigInt(s)**2n));
```

Three archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) charges the exact primary register; [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) shows how a finite prefix can certify separation, not equality; [residue-tree precision](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) distinguishes the full integer carrier from a low-bit observer. The prior factor-free dividend becomes reusable as an exact quotient signature. The next useful step is to add another full signed/positive menu with new factors outside P-1, keeping the large quotient lower bound without repeating the four-million-step test.
