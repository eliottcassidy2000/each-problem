# S56c transfer: Paley beats interval on actual 7-cycles at every eligible prime

2026-12-30. Source [kind-pasteur S56c](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0). The archived trace-alternation statement needs the [previous signed-wrap correction](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97); the H-maximizer question is not being claimed. This transfer proves the seventh actual-cycle comparison (as suggested by S56c's numerical rows), and makes [Shannon's spectral collision](https://github.com/eliottcassidy2000/each-problem/commit/7bfad2f47f614491536f656e098bbe0e1920f5f5) quantitatively repairable with a named matrix bank.

## 1. Exact seventh correction in matrix form

For adjacency A let t_v=(A^3)_vv, q_v=(A^4)_vv; the rooted walks of these lengths are simple. For distinct i,j write
    t_ij=A_ij(A²)_ji + A_ji(A²)_ij,
    q_ij=A_ij(A³)_ji + A_ji(A³)_ij + (A²)_ij(A²)_ji.
The first two terms of q count consecutive positions, the last counts opposite positions: the two intermediate vertices must differ in a tournament, since an equality would use both directions at an incident pair. These are the actual vertex and pair cycle incidence quantities.

By [Lagrange's exact overlap bank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-seventh-trace-small-overlap-bank.md), or immediately by the degree-seven coefficient of minus log det(I-zA) and inclusion-exclusion of the common vertex set,
    tr(A^7)/7 - c7 = I34 = 2c4 + sum_v t_v q_v - sum_{i<j} t_ij q_ij.
Every quadrangle supports exactly two directed triples, accounting for the entire triple inclusion-exclusion term. Thus the one additional scalar W=sum_v t_v q_v -sum_pairs t_ij q_ij suffices alongside the spectrum; compute it with matrix powers through four, without enumerating all triangles or quadrangles. For Shannon's coefficient formulation d34=(c3-2)c4-W. On the full seven-site collision this distinguishes the two actual c7 values.

## 2. Evaluate the register on Paley and interval

Put p=2m+1=4h+3, m=2h+1, h>=1. Both tournaments are vertex-transitive regular; t_v=m(m+1)/2, q_v=4c4/p. For each of the m directed step lengths s in the interval:
    t_s=s,
    q_s=s(s-1)+binom(2m-s,2)-3binom(m-s,2)
       =m(m+1)/2+(m-2)s.
Indeed the two-step forward and backward counts are s-1 and s. The backward three-step count is the number of triples from [1,m] summing to 2m+1-s; there is no second multiple in the support, and bounded-composition inclusion-exclusion gives the binomials above. Each step labels p arcs, each quadrangle contains six unordered pairs. Hence
    c4(I)=p m (m²-1)/6,
    I34(I)=[2+2m(m+1)] c4(I)-p sum_{s=1}^m s [m(m+1)/2+(m-2)s].
For Paley, double regularity gives A²=h A+(h+1)A^t and A^t A has offdiagonal h. Thus t_s=h+1, q_s=3h(h+1), for every directed edge, yielding
    c4(P)=p m (m²-1)/8,
    I34(P)=(2m²-m-1)c4(P).
No statistical approximation or spectral proxy for the overlap is used.

## 3. The closed factorization

Paley's two nontrivial adjacency eigenvalues satisfy lambda²+lambda+(h+1)=0, each with multiplicity m. Thus write lambda^k=a_k+b_k lambda and use a_(k+1)=-(h+1)b_k, b_(k+1)=a_k-b_k, starting (1,0). This gives
    tr(A_P^7)=m^7+m(2a_7-b_7).
The interval word count gives
    tr(A_I^7)=p sum_{r=1}^3 sum_{j=0}^{2r-1} (-1)^j binom(7,j) binom(rp-jm-1,6).
For m>=3 the only possible multiples are p,2p,3p; the omitted terms are zero exactly (j=2r gives top r-1<6, and larger j gives negative top), and polynomial binomials in the retained nonnegative tops are valid even when fewer than six. Both expressions are polynomials in h of degree <=7. Subtract I34 by section 2, simplify, and obtain
    c7(P)-c7(I)
    = h(h+1)(4h+3)(2h+1)(2h-1)(12h-7)/30
    = p m(m²-1)(m-2)(6m-13)/120.
Every factor is positive for h>=1. In particular the actual 7-cycle advantage never crosses at 19, even though the full Hamilton count crosses there. Example differences at p=7,11,19 are 7,561,32718 respectively. The result is valid for the usual Paley tournament whenever its cyclic prime comparison is defined (p prime=3 mod4); the formula for Paley itself only uses its doubly regular parameters. It is NOT an assertion about every odd-cycle length or the global Hamilton maximizer.

Exact algebra replay: because the degree bound <=7 was proved from bounded composition and the eigenvalue recurrence, eight exact comparison points certify the displayed factorization as a polynomial identity, unlike the old interpolation artifact.
```js
function bin(n,k){if(n<k||n<0)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function trI(m,k){let n=2*m+1,x=0n;for(let r=1;r*n<=k*m;r++)for(let j=0;j<=k;j++)x+=BigInt((-1)**j)*bin(k,j)*bin(r*n-j*m-1,k-1);return BigInt(n)*x}
function trP(m,k){let h=(m-1)/2,a=1n,b=0n;for(let i=0;i<k;i++)[a,b]=[-BigInt(h+1)*b,a-b];return BigInt(m)**BigInt(k)+BigInt(m)*(2n*a-b)}
function gap(m){let n=BigInt(2*m+1),M=BigInt(m),c4P=n*M*(M*M-1n)/8n,c4I=n*M*(M*M-1n)/6n;let op=(2n*M*M-M-1n)*c4P,oi=(2n+2n*M*(M+1n))*c4I-n*M*(M+1n)*(3n*M*(M+1n)+2n*(M-2n)*(2n*M+1n))/12n;return (trP(m,7)-trI(m,7))/7n-op+oi}
for(let h=1n;h<=8n;h++){
 let rhs=h*(h+1n)*(4n*h+3n)*(2n*h+1n)*(2n*h-1n)*(12n*h-7n);
 if(rhs%30n!==0n||gap(Number(2n*h+1n))!==rhs/30n)throw Error(String(h));
}
console.log("8 exact polynomial identity checks");
```

## Source and additional archive lenses
- [S56c actual correction](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0): its p=7 and 11 rows become an all-prime closed theorem, whereas the extrapolated unwrapped trace sign has already been corrected.
- [S60 zero-sum Walsh analysis](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/zero_sum_walsh_analysis.py) distinguishes exact word representations from a spectral coefficient fit; here interval bounded-word counts are exact.
- [Finite differences of the column](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-handoffs-are-finite-differences-of-the-column.md): a bounded-degree proof makes finite polynomial verification legitimate; mere low-order interpolation is not being used to infer all-prime behavior.
- [Lagrange's overlap bank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-seventh-trace-small-overlap-bank.md) is the exact inherited inclusion-exclusion entry point; the all-prime factorization is the new evaluation.
