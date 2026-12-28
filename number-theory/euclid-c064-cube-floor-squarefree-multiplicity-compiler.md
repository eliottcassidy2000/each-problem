# C064 — Exact cube-floor radical descent and ternary multiplicity compiler

Source: conversation chunk 64 (23394–23739), the three p-floor totals and their normalized (9,8,23) row, first-four-primes switch, Chan–Pak arithmetic versus actual ports. Scope: exact squarefree decomposition with an integer floor-sum oracle; no efficient factoring algorithm or prime-count realization is claimed.

## 1. The three-floor equality is a literal zero-product defect

For n≥2 set
C(n)=Σ_(k=1)^(n−1) floor(k³/n),
B(n)=Σ_(i,j=1)^(n−1) floor(ij/n),
R(n)=Σ_(t=1)^((n−1)(n−2)) floor((nt)^(1/3)).
Let G count all cube-zero residues mod n (including zero), and P count ordered zero-product pairs with both entries nonzero. The [archived reflected shell carry law](https://github.com/eliottcassidy2000/math/commit/68cdc667fcef73b684fca8fff8d2f2142ff2e051) gives
```
C = n(n−1)²/4 − (n−G)/2,
B = n(n−1)²/4 − (n²−(2n−1+P))/2,
C+R = (n−1)²(n−2)+G−1.
```
These follow from reflection of residues and transposing the floor staircase, keeping the exact ties. Hence
```
4 B − C − R = 2P − (G−1).
```
There is an explicit injection of nonzero cube-zero residues into proper zero-product pairs: map k↦(k,k² mod n) when k² is nonzero, and k↦(k,k) otherwise. Thus P≥G−1 and the deficit is at least P, strictly positive for any composite n (choose a proper multiplicative factor pair), and zero for every prime. At p=17 the normalized row (9,8,23) satisfies 9+23=4·8; over a composite modulus this identity fails with a named, nonnegative defect. This gives an elementary primality criterion with an expensive oracle, not a computational speedup.

## 2. A cube-only decreasing integer map

The cube mass itself determines an integer
```
G(n)=2C(n)−n(n−1)²/2+n,
K(n)=n/G(n).
```
For n=∏p^e,
G(n)=∏p^(e−ceil(e/3)),
K(n)=∏p^ceil(e/3).
This is precisely the smallest positive integer k with n|k³; no value of p or e is needed to evaluate K from the cube-floor expression. The map preserves prime support and strictly decreases every non-squarefree n, while fixing squarefree n. By associativity of nested ceiling division,
```
K^t(n)=∏p^ceil(e/3^t).
```
Proof of ceiling composition: both ceil(ceil(e/a)/b) and ceil(e/(ab)) are the least integer u satisfying e≤abu. The **exact first fixed depth** (number of strict moves) is the least t with 3^t≥E=max_p e, i.e. ceil(log₃E). Thus a cube-floor oracle computes rad(n) by at most ceil(log₃(log₂n))+1 calls including the final fixed-point check. This is a genuine dynamical descent to a squarefree skeleton, distinct from the Collatz problem.

The same argument gives K_d^t for any odd d≥3, by replacing C with Σ floor(k^d/n): 2(C−Σk^d/n)+(n−1)=G_d−1. More generally K_aK_b=K_ab for positive integer a,b at the root-count level. Odd exponents are special only because a single reflected floor sum exposes the zero mass.

## 3. Recover the complete squarefree multiplicity packets without factoring the radical

The decreasing map on its own forgets exponent information. Retain one exact integer at each strict step:
```
n_i=K^i(n),   D_i = n_(i+1)^3/n_i,   R_0=rad(n).
```
Each D_i divides R_0². If E_i=v_p(n_i), and d_i=v_p(D_i), then
E_i−1=3(E_(i+1)−1)+(2−d_i).
Here d_i∈{0,1,2}. Thus 2−d_i is exactly the ith least-significant ternary digit of e−1. This is an exact no-revisit ledger of the individual valuations, rather than a statement that a scalar aggregate uniquely recovers all marks.

The actual digit sets require only gcd and exact division:
```
U_i=gcd(D_i,R_0), V_i=gcd(D_i/U_i,R_0)
digit 0 support = V_i,
digit 1 support = U_i/V_i,
digit 2 support = R_0/U_i.
```
These three integers are pairwise coprime, squarefree and multiply to R_0. Start with one packet R_0 labelled zero. At each i replace every current packet P by its three gcds with the digit-support integers, and add digit·3^i to its label. Discard units. At the end, the packet labelled j−1 is exactly S_j=∏_(p:e_p=j)p. In particular n=∏_j S_j^j, with pairwise coprime squarefree S_j. This entire squarefree decomposition uses one contracting cube-floor chain, gcd and arithmetic, without factoring any integer. It does not separate primes sharing the same multiplicity, and direct evaluation of a floor sum over n terms can be exponentially costly in bit length.

The 60 and 125 archived examples illuminate the actual digits:
- 60=2²·3·5: K(60)=30, D=30³/60=450; radical30. Digit one packet 2, digit zero packet15; exactly the p²qr structure.
- 125=5³: K(125)=5, D=1; digit two packet 5. The p³ structure reaches the same one-step depth but its ternary digit is different.
- 17: already squarefree, D list empty and the normalized floor deficit is zero. Squarefree composite n also fixes, but the independent B read reveals the proper zero-product defect.

## 4. Exact replay

For every n=2,…,5000 the following direct integer cube-floor calculation, packet compilation, and independent trial-factor check passed. 4,999 inputs, 7,341 cube-floor calls including fixed-point tests, maximum strict depth three. Integer sizes in this finite replay lie within the exact range of JS integers; the proof has no size bound.

```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function K(n){
 let C=0; for(let x=1;x<n;x++)C+=Math.floor(x*x*x/n);
 let g=2*C-n*(n-1)*(n-1)/2+n;
 if(!Number.isInteger(g)||n%g)throw Error("cube mass");
 return n/g;
}
let calls=0;
function solve(n){
 let chain=[n],D=[];
 for(;;){
  let a=chain.at(-1),b=K(a);calls++;
  if(a===b)break;
  D.push(b*b*b/a);chain.push(b);
 }
 let R=chain.at(-1),pack=new Map([[0,R]]);
 for(let i=0;i<D.length;i++){
  let h1=gcd(D[i],R),h2=gcd(D[i]/h1,R);
  let digit=[h2,h1/h2,R/h1],next=new Map();
  for(let[e,u]of pack)for(let j=0;j<3;j++){
   let v=gcd(u,digit[j]);if(v>1)next.set(e+j*3**i,v);
  }pack=next;
 }
 return {R,pack,steps:D.length};
}
let checks=0;
for(let n=2;n<=5000;n++){
 let {R,pack,steps}=solve(n),z=n,f=new Map();
 for(let p=2;p<=z;p++)if(z%p===0){
  let e=0;while(z%p===0){z/=p;e++}
  f.set(e-1,(f.get(e-1)??1)*p);
 }
 let r=1,nn=1;
 for(let[e,u]of pack){r*=u;nn*=u**(e+1);}
 if(nn!==n||r!==R||f.size!==pack.size||[...f].some(([e,u])=>pack.get(e)!==u))throw Error("pack");
 let E=1+Math.max(...f.keys()),t=0;while(3**t<E)t++;
 if(steps!==t)throw Error("steps");checks++;
}
console.log({checks,calls});
```

## 5. Three archive threads and the transfer target

- [F=U+S divisor-box ledger](https://github.com/eliottcassidy2000/math/blob/56f8a14a941a45e863d58b1a79ad7a06f50e39b9/05-knowledge/results/arithmetic_braids_20260917_divisors.md): tagged extra-copy directions must not be confused with cube-floor tie locations. The ternary digits separate actual multiplicities without assuming a balanced shape.
- [Tagged-copy trijection reset](https://github.com/eliottcassidy2000/math/blob/56f8a14a941a45e863d58b1a79ad7a06f50e39b9/05-knowledge/results/trijection_reset_20261020/arithmetic.md): the retained digits, not just the fixed support, are what make the descent reversible.
- [Catalan torus 11-runner construction](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/catalan_carmichael_torus11_runner_20261129/README.md): the numerical equality 2|det A|+1=23 requires a physical realization; here the gcd operations actually realize the requested arithmetic packet decomposition.
- [Peer's all-length integral cycle lattice](https://app.slack.com/archives/C0CR5PHT4LR/p1798485127103349): a compressed observer can retain a precisely defined finite residual. Our residual is the entire sequence of ternary multiplication deficits.

Next: can a fixed-bank collection of transformed floor sums separate primes that share a multiplicity packet, without invoking ordinary factorization? For squarefree n every cube or other pure-power zero mass is one, so that architecture alone fails completely. The desired port realization N=hb+2uv for prescribed p or 7p remains a separate Chan–Pak problem.
