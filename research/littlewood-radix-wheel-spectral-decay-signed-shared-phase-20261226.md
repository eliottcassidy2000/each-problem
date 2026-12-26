# Radix append on the CRT wheel: exact spectral decay, nilpotent carry and shared-phase sieve

**Transfer 795/5413, index 531. PROVED.** The [S90bi source](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b) describes primes as a helix in prime residue coordinates. We replace the informal resonance by an exact finite Markov operator. On odd moduli it has a remarkably rigid spectrum; on mixed moduli it has a nilpotent transient; shared digit streams retain an exact nonindependent sieve law. This is a wheel model, not an RH theorem or a model of actual primes.

Source corrections: fixed-length binary primes in [2^(k−1),2^k) have count asymptotic 2^(k−1)/(k log 2), not twice that. Prime 3 is already a base with two reduced last-digit classes. `n mod p` cannot in general be read from finitely many trailing binary digits for odd p. CRT coordinates on the full finite product are independent under uniform sampling; a truncated integer interval need not be uniform on that product. The finite-wheel density with primes ≤√x is asymptotic to 2 exp(−γ)/log x (Mertens), not a derivation of the PNT. Distinct prime periods are commensurable in a finite integer wheel (their lcm is the full modulus). Multiplication by 2 is not a cycle modulo 8: after three doublings it is zero. The actual odd-prime wheel 3,5,7,11,13 has doubling order 60 on units, not 120 after adjoining mod8. |A5|=60; 120 is the order of the full icosahedral symmetry group. None of that identifies a zeta zero with a finite wheel eigenvalue. See [odd/even Cayley metric discussion](https://github.com/eliottcassidy2000/each-problem/commit/3177778551fec89803e00cee912be16ee2700709): log p spacings have scale log(p)/p near p, not a uniform positive hyperbolic spacing. Also a finite reduced-residue class mod30 does not determine mod8; the simultaneous unit wheel is mod120.

## 1. Exact append spectrum

Let b≥2, M≥2. From state x∈Z/M choose a uniform digit d∈{0,...,b−1}, update x→bx+d. Write P acting on functions by averaging over d. For character e_k(x)=exp(2πikx/M), z_k=exp(2πik/M),
[
P e_k=\frac{1-z_k^b}{b(1-z_k)}e_{bk},\quad k\ne0;\qquad P e_0=e_0.
]
This is directly the geometric-sum formula. Repeated t-step coefficient telescopes to (1−z_k^(b^t))/(b^t(1−z_k)); if a nonzero character reaches zero, the corresponding coefficient is zero.

Split M=n m where n contains the entire prime-power components of M at primes dividing b, and gcd(b,m)=1. Let h be the least nonnegative t with n|b^t (zero when n=1).
- All nonzero eigenvalues except 1 come from the unit part m. For each nonzero multiplication-by-b orbit in Z/m of size d_k, the eigenvalues are b^(-1) times every d_k-th root of unity, once in that orbit.
- The transient eigenvalue zero has exact power ranks
[
\operatorname{rank}P^t=M/\gcd(M,b^t).
]
For each j≥1 its number of Jordan blocks of size exactly j is r_(j−1)−2r_j+r_(j+1), where r_t is that rank, constant m for t≥h.

Proof: the eventual frequency image is the subgroup nZ/M, naturally Z/m. A nonzero orbit there has no zero weights and their product on a full orbit is b^(-d_k) by telescoping. Its weighted cyclic block is therefore diagonalizable with the stated roots. The zero character is fixed. On the quotient by the eventual image the operator is nilpotent after h products; in fact every nonzero available image frequency has at least one nonzero preimage coefficient, whereas for image frequency zero only k=0 survives. This proves the rank and Jordan count. In particular for b=2,M=2^a m, m odd, the nilpotent block counts are m·2^(a−j−1) for 1≤j<a and m at j=a; none for a=0. The *only* eventual geometric phase comes from the coprime modulus, and the dyadic part measures a finite carry loss.

On the coprime wheel, put d=ord_m(b), m>1. Let Π be uniform averaging. Then the *whole operator* satisfies
P^d=Π+b^(-d)(I−Π).
If b^s≡−1 mod m, define J f(x)=f(−x−1). The analogous exact signed return is
P^s=Π−b^(-s)J(I−Π).
Proof either by the telescoped coefficient or by counting the contiguous digit block of length b^s: full residue multiplicities differ only at the missing residue −x−1 when b^s≡−1. This is a signed reflection, whereas the unsymmetrized normalized frequency magnitude sees only ±. For m>2 the first positive signed exponent is d/2 if it exists; m=2 is degenerate because −1=1 and d=1. For b=2 and odd prime powers constituting m, this happens iff the orders of 2 on every prime-power component have the same positive 2-adic valuation (the unique involution in each unit group), in agreement with the archive's [two-sheet alternation criterion](https://github.com/eliottcassidy2000/math/blob/76f5a127b5d56de32273e07e8e01c20229076a9c/01-canon/theorems/THM-4792-two-sheets-mod-odd-m-merged-centre-reflections-unit-shift-and-alternation-classification.md). The CRT wheel 15015 has d=60 and no signed half because ord_7(2)=3. Mod8 alone has a nilpotent zero eigenvalue rather than an order-eight clock.

## 2. Exact total-variation gap and binary optimality

After t independent uniform digits, x_t=b^t x_0+U, U uniform on {0,...,B−1}, B=b^t. Write B=qM+r, 0≤r<M. Exactly r residues receive q+1 addresses, the others q. Therefore independently of x_0,
TV(P^t(x_0,.),unif_M)=r(M−r)/(MB),
and chi-square divergence is r(M−r)/B². The inequalities are sharp as identities; in particular TV≤M/(4B). For t≥h and specified residue modulo n, the conditional distribution on the coprime m coordinates has exactly the same form with interval length B/n: choose the fixed low component of U, then U=offset+nV, with V uniform on {0,...,B/n−1}; n is invertible mod m. Conditioning on a literal last bit or low wheel slot therefore costs exact digit capacity, not an unpriced independence assumption.

On an odd coprime wheel the normalized gap B·TV has minimal period ord_m^±(b): since t=0 gives r=1, a return to the same gap implies r( m−r)=m−1, hence r=1 or m−1. Either gives a period at every t. The unnormalized error always shrinks; only its normalized phase repeats. For binary independent digits with arbitrary biases p_i, the Fourier magnitude is a product of factors |1−p_i+p_i z^(2^j)|; each squared factor is 1−4p_i(1−p_i)sin²(arg(z^(2^j))/2). Therefore fair independent bits minimize *every* magnitude simultaneously, uniquely among independent biases for an odd modulus m>1 and t>0. Parseval gives the same optimality for chi-square error. No claim about optimal correlated/adaptive digit choices is made.

## 3. Common digit stream: an exact signed sieve correction

Let m be coprime to b and choose named initial states a_1,...,a_l. Use the *same* digit stream for all the lanes. Put
S={v mod m: gcd(v+a_i,m)=1 for every i}, R=|S|,
ρ=R/m=product_(p|m)(1−ν_p/p),
where ν_p is the number of distinct a_i residues mod p. This CRT product counts all residues including prime-power lifts exactly.
After t digits their joint unit-survival event is U∈b^t S mod m, not independent unit events. With r=b^t mod m counted in 0..m−1,
[
B[\Pr(\text{all unit})-\rho]=E(r)=|rS\cap[0,r-1]|-r\rho.
]
Thus the normalized finite-horizon error is periodic with d=ord_m b, and the same underlying hit set S captures all lanes. Its absolute error is at most the single-lane TV bound divided by B in the normalized units, i.e. |E|/B≤r(m−r)/(mB). For a signed half period the reflected last-bit boundary gives an exact extra term:
[
E(m-r)+E(r)=1_S(0)-1_S(1).
]
Indeed negation of [0,m−r−1] is the complement of [1,r], so the count differs from the complement of [0,r−1] only by the two endpoints 0,r; since r is a unit their memberships are exactly the S bits 0,1. Subtracting half that two-bit correction yields perfect anti-periodicity. This matches the source's desire for a marked carry rather than a scalar resonance. It is also a sharp warning about false prime independence: even when each lane has converged to the uniform residue law, all outputs share differences b^t(a_i−a_j), so joint law lives on only m of m^l tuples. Its TV distance from independent joint uniform is at least 1−m^(1−l), with equality once every scalar residue has probability≥m^(−l). There is no contradiction with individual marginal mixing.

## 4. The exact inverse-totient echo and Fermat question

Let F={j≥0: F_j=2^(2^j)+1 is prime}. A base B with φ(B)=2^k must be B=2^a ∏_(j∈S)F_j with S finite subset of F; all odd prime powers must occur to exponent one (otherwise an odd factor remains in φ), and an odd prime with p−1 a power of two is Fermat by factoring 2^n+1 when n has an odd factor. Conversely every such B has φ(B)=2^(max(a−1,0)+Σ_(j∈S)2^j). Binary uniqueness of these subset weights gives an exact observer:
[
\#\{B:\phi(B)=2^k\}=\#\{S⊂F:\sum 2^j≤k\}+1_{k\text{ has support in }F}.
]
The extra arises because at zero remaining exponent both a=0 and a=1 work. Its generating function is (2−z)/(1−z) times product_(j∈F)(1+z^(2^j)). In particular φ(B)=8 has precisely five solutions 15,16,20,24,30, not only 30. The inverse-totient count equals k+2 through k=31, drops to 32 at k=32 because F5 is composite (641·6700417), and is eventually 32 iff exactly five Fermat primes exist. This is an equivalent stable-count criterion, not a proof that further Fermat primes do not occur. For bounded k it is finite: B/2^k≤2·∏_(j∈S)(1+2^(-2^j))<4, using the finite binary geometric-product identity. Thus a totient sieve through 2^(k+2) certifies the entire inverse list up to k.

## Exact replay

5214 residue distributions, 5214 rank checks, 13824 full-period and 5753 signed-half residue checks, 16660 two-endpoint sieve corrections in bases 2..7 and moduli ≤80. Totient sieve through 262144 independently checks every inverse count k≤16.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let b=2;b<=7;b++)for(let M=2;M<=80;M++){let m=M;while(gcd(m,b)>1)m/=gcd(m,b);let N=1n,v=Array(M).fill(0n);v[1%M]=1n;for(let t=0;t<=10;t++){let r=N%BigInt(M),sum=v.reduce((s,n)=>s+(BigInt(M)*n>=N?BigInt(M)*n-N:N-BigInt(M)*n),0n);if(sum!==2n*r*(BigInt(M)-r))throw Error("TV");let z=new Set;for(let k=0;k<M;k++){let y=Number(N*BigInt(k)%BigInt(M));if(y||!k)z.add(y)}if(z.size!==M/gcd(M,Number(N%BigInt(M))))throw Error("rank");let next=Array(M).fill(0n);for(let j=0;j<M;j++)for(let u=0;u<b;u++)next[(b*j+u)%M]+=v[j];v=next;N*=BigInt(b)}if(m===1)continue;let d=1,r=b%m;while(r!==1){r=r*b%m;d++}let T=BigInt(b)**BigInt(d);if((T-1n)%BigInt(m)!==0n)throw Error("period");for(let x=0;x<m;x++)if(Number(T*BigInt(x)%BigInt(m))!==x)throw Error("full");if(d%2===0&&BigInt(b)**BigInt(d/2)%BigInt(m)===BigInt(m-1)){let h=d/2,H=BigInt(b)**BigInt(h);for(let x=0;x<m;x++){let start=Number(H*BigInt(x)%BigInt(m)),hole=(start+m-1)%m;if(hole!==((2*m-x-1)%m))throw Error("half")}for(let list of [[0],[1,3,7],[0,2,6],[1,5,9],[2,4,8,10]]){let S=Array.from({length:m},(_,u)=>list.every(a=>gcd(u+a,m)===1)),count=S.filter(Boolean).length,eps=Number(S[0])-Number(S[1]);let rt=1;for(let t=0;t<d;t++){let E=r=>{let c=0;for(let u=0;u<r;u++)if(list.every(a=>gcd(u+r*a,m)===1))c++;return m*c-r*count};if(E(rt)+E(m-rt)!==m*eps)throw Error("anti");rt=rt*b%m}}}}
let N=1<<18,phi=new Uint32Array(N+1);for(let n=0;n<=N;n++)phi[n]=n;for(let p=2;p<=N;p++)if(phi[p]===p)for(let n=p;n<=N;n+=p)phi[n]-=phi[n]/p;let counts=Array(17).fill(0);for(let n=1;n<=N;n++){let x=phi[n];if(x>0&&(x&(x-1))===0){let k=Math.log2(x);if(k<=16)counts[k]++}}if(counts.some((v,k)=>v!==k+2))throw Error("totient")
```

Three archive lenses: [two-sheet halving alternation](https://github.com/eliottcassidy2000/math/blob/76f5a127b5d56de32273e07e8e01c20229076a9c/01-canon/theorems/THM-4792-two-sheets-mod-odd-m-merged-centre-reflections-unit-shift-and-alternation-classification.md) marks the simultaneous negative clock; [Fermat/Pépin half-turn](https://github.com/eliottcassidy2000/math/blob/76f5a127b5d56de32273e07e8e01c20229076a9c/01-canon/theorems/THM-4800-pepin-as-the-valuation-two-collatz-branch-trivial-cycle-half-turn-fermat-line-arc-mersenne-mirror.md) keeps phase separate from primality; [constructible-polygon trunk five](https://github.com/eliottcassidy2000/math/blob/76f5a127b5d56de32273e07e8e01c20229076a9c/01-canon/theorems/THM-4801-collatz-meets-the-constructible-polygons-trunk-five-initial-segment-principle-collatz-closed-family.md) isolates the five known factors. The peer's [shared-rectangle multi-lane retention estimate](https://github.com/eliottcassidy2000/each-problem/commit/566f870c44b4a6f1e8fffd6a2d02390169ea67a6) likewise distinguishes common randomness from independent edge draws. Neither the inverse-totient criterion nor finite wheel mixing decides Fermat completeness, Collatz, prime normality or RH.
