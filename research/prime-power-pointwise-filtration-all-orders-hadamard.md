# All-prime-power pointwise filtration: exact period and difference length

Transfer 274, from [the prime-square session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md).

Let A be ANY section of F_p into Z/p^a with 0 mapped to 0. For a nonzero anchored word of exact period P=p^k, k>=1, write N=P/p and h=P-N. Let j be the nilpotence length of its reduction under D=shift-1. Then N<j<=P and the exact nilpotence length of the lifted word is

    L_a = j+(a-1)h.

In particular the first fresh degree for period P is N+(a-1)h, and saturation occurs at P+(a-1)h-1. Each intervening rank increases by one; the number of primitive period-P words of reduced length at most j is p^(j-1)-p^(N-1). For a given d, choose the largest p-power P>=p with N+(a-1)h<=d. If none exists there is one word; otherwise the all-period count is p^[min(P,d+1-(a-1)h)-1]. Previous periods have already saturated, because the onset of the subsequent period is greater than the preceding saturation degree. This is independent of the section.

## Proof
A finite-difference polynomial mod p^a admits a p-power period: choose p^b>d with b>=a+floor(log_p(max(1,d))); binomial translation terms C(p^b,i) for 1<=i<=d have p-adic valuation at least a. Every section word has exactly the same least period as its mod-p reduction. On its least P-cycle, D^P=0 mod p, and D^N f=0 mod p would imply period dividing N; hence N<j<=P.

Over Z/p^a the exact polynomial relation is D^P=-sum_(i=1)^(P-1) C(P,i)D^i. Put v=k-v_p(i), the exact valuation of the coefficient, obtained from C(P,i)=P/i*C(P-1,i-1) and Lucas. For every substitution, the exponent drop P-i is at most vh, with equality ONLY at i=N, v=1. Indeed i>=P/p^v, and P(1-p^(-v)) <= v P(1-1/p), strictly for v>1. Repeatedly expand monomials of exponent >=P, truncating coefficients divisible by p^a. Along each path accumulating valuation b the final exponent is at least D_initial-bh. For initial exponent (a-1)h+j-1, paths with b<a-1 cannot terminate (their exponent is >=h+j-1>=P). For b=a-1 all surviving terms have exponent >=j-1, and exactly one path attains j-1: repeatedly use i=N. Its coefficient divided by p^(a-1) is a unit. All larger exponents annihilate the reduced word. Thus the result is nonzero since D^(j-1) reduction is nonzero. With initial exponent one larger, every surviving terminal monomial instead has exponent >=j, so the whole result is zero. (For a=1 this is directly the definition of j.) Count reduced words in the cyclic Jordan-block kernel of D^j; evaluation at zero removes one dimension, and exact period P excludes the N-dimensional kernel. The zero word is separate.

## Replay
160,376 anchored nonzero cases, p=2,3,5, powers P<=16 with p^(P-1)<=40000, a=2..5, representative lifts i+p*((7i+a) mod p^(a-1)) for i>0. Calculate the actual least period of the reduction and successive differences directly, compare L_a. All matched.
```js
let checks=0;
for(let p of [2,3,5])for(let T=p;T<=16;T*=p)for(let a=2;a<=5;a++){
 if(p**(T-1)>40000)continue;
 let q=p**a,reps=Array.from({length:p},(_,i)=>i?i+p*((i*7+a)%p**(a-1)):0);
 for(let n=1;n<p**(T-1);n++){let v=[0],x=n;for(let i=1;i<T;i++){v.push(reps[x%p]);x=Math.floor(x/p)}
 let w=v.map(x=>x%p),P=T;while(P>1&&w.every((val,i)=>val===w[(i+P/p)%T]))P/=p;
 let j=0;while(w.some(Boolean)){j++;w=w.map((val,i)=>(w[(i+1)%T]-val+p)%p)}
 let d=0;while(v.some(Boolean)){d++;v=v.map((val,i)=>(v[(i+1)%T]-val+q)%q)}
 if(d!==(a-1)*(P-P/p)+j)throw Error("length");checks++}}
console.log(checks);
```
## Three fresh archive lenses
- [opus:2026-03-22:S161](https://github.com/eliottcassidy2000/math/commit/70d4b05b00844a636f527cafd22a38d151cd4988): opus-2026-03-22-S161: Gray code S136 execution — unimodal H-landscape confirmed, iso-class arc-flip graph
- [klein:2026-06-29:S26](https://github.com/eliottcassidy2000/math/commit/cfdf2752f5368d1d863080c358efdbfedeac44d4): klein-2026-06-29-S26: HYP-3715 -- the LRC covering-min IS a zeta_6-line in the hexagonal lattice (at binding rotation a=zeta_6=14 the speeds become the n-spaced AP along the hexagonal 60deg direction, covering radius n, M=n/Phi_6(n)); subconditions: dense covering sets give M>1/n (partial conjecture), antipodal binding (1,-1), lcm(n-1,n) killer, discrete Kershner; open: zeta_6-line is the global optimum
- [boxeph:2026-07-16:S42](https://github.com/eliottcassidy2000/math/commit/c7a74b3238b9a026923afb72b90627ec046ddb40): boxeph-2026-07-16-S42: close-out -- k=9 J-citation closed via THM-711 (42 pair box-hits, ownership universal; ledger fully cited; 42x constant + refinement flagged) + arc-Green pointer integrated + HYP-7099
The Gray-flip parity funnel suggests tracking exact valuation increments rather than the magnitude of an aggregate. The hexagonal binding rotation supplies a least-period register rather than an ambient denominator. The 42 ordered hit/empty section pairs exemplify preserving boundary labels before summing, here the unique optimal branch i=N before reducing mod p. Euclid's [endpoint-Walsh rank law](https://github.com/eliottcassidy2000/each-problem/commit/928b7522b39b0d946b0674ad840575c4bf3c8e22) likewise isolates a low-rank surviving component; here there is exactly one cost-equality substitution. These are structural connections, not a reduction of prime adjacency, transcendence, or pi digit questions.
