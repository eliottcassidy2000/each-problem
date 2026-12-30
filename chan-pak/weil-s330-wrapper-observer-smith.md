# Integral precision of the repeated triangle-wrapper observer
2026-12-30. Chronological transfer 743, S330, index 5390.

The [archived observation-depth theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/HIDDEN_COMPOSITION.md) says that repeated wrapping with the same nonempty tournament W detects consecutive evaluations of the optional-slot polynomial. Here is the exact integral Smith normal form of that observer.

Let w_j=Q_W(j). For any input sequence v_j with v_0=0, the archived polynomial wrapper acts as the tridiagonal operator
    (Tv)_j = a_j v_(j+1) + d_j v_j + b_j v_(j-1)
    a_j=j(w_(j+1)-w_j), b_j=j(w_(j-1)-w_j),
    d_j=j(3w_j-w_(j+1)-w_(j-1)).
For an actual tournament polynomial, T is precisely one cyclic wrapper with new singleton; H after k wrappers is (T^k v)_1. The zero boundary remains zero.

## The exact Smith theorem
For any r>=1 the first r scalar observations are an integer linear map M from (v_1,...,v_r). Let P_1=1 and P_j=product_(i=1)^(j-1) a_i. Then
    M = U diag(P_1,...,P_r)
where U is integer lower triangular with diagonal 1 (row k+1 corresponds to depth k). In particular the displayed diagonal is the Smith normal form.

Proof: expand the (1,j) entry of T^k as a sum over nearest-neighbour walks of length k, including stays, from 1 to j. Every such walk crosses each forward edge i->i+1 for 1<=i<j at least once. Therefore each walk monomial contains P_j. No walk exists if k<j-1; the unique walk when k=j-1 is all forward and has weight P_j. Nonempty W has a_j>0, and P_j divides P_(j+1), so the triangular integer quotient is unimodular and the positive diagonal is already in divisibility order. This also explains why the generic resultant branch is not the issue in this observer: no elimination denominators other than these explicitly marked crossings arise.

Modulo any positive M0, two arbitrary input banks have identical first r scalar observations iff
    v_j-v'_j = 0 mod M0/gcd(M0,P_j) (1<=j<=r).
Thus its image has size product_j M0/gcd(M0,P_j), and kernel size product_j gcd(M0,P_j). This is a sharp statement for arbitrary integral input registers; realizable tournament evaluations have further algebraic constraints.

## Singleton companion: factorial precision
For W singleton, w_j=j, a_j=j, b_j=-j, d_j=j^2. The Smith factors are 0!,1!,..., (r-1)!.
Reading to precision p^e recovers the jth slot to precision exactly max(0,e-sum_(h>=1) floor((j-1)/p^h)) on the unrestricted register. Thus the first lost digit is a factorial carry rather than an arbitrary measurement defect.

For polynomial input reduced modulo p, values are periodic of period p, v_0=0. The first p-1 readings determine all values over F_p, because factors through (p-2)! are units, and later readings give no new information on that finite field. For odd p, if input order parity is known, v_(p-j)=(-1)^n v_j, so even the first (p-1)/2 readings suffice; the parity follows from the odd-cycle packing formula. None of this reconstructs a tournament up to isomorphism. For a general companion, the first j with a_j=0 in F_p cuts the forward observation path; values strictly beyond that cut cannot affect ANY future reading, because every walk must cross the zero edge. This is a statement of literal modular separation.

## Exact replay and related archive mechanisms
The following JS works over BigInt; it tests M=U diag(P), the triangular support and unit quotient diagonal for each r=1..18 and each transitive companion order e=1..4 (8436 coefficient checks). The walk proof supplies all nonempty W.
```js
for(let n=1;n<=18;n++)for(let e=1;e<=4;e++){
  const W=x=>BigInt(x)**BigInt(e);
  let v=Array(n+1).fill(0n); v[1]=1n;
  let c=1n, P=[0n,1n];
  for(let j=1;j<n;j++){c*=BigInt(j)*(W(j+1)-W(j));P.push(c)}
  for(let k=0;k<n;k++){
    for(let j=1;j<=n;j++){
      if(v[j]%P[j]!==0n || (j===k+1&&v[j]!==P[j]) ||
         (j>k+1&&v[j]!==0n)) throw Error("observer");
    }
    let u=Array(n+1).fill(0n);
    for(let j=1;j<=n;j++){
      let x=BigInt(j), a=x*(W(j+1)-W(j)),b=x*(W(j-1)-W(j)),
          d=x*(3n*W(j)-W(j+1)-W(j-1));
      u[j]+=v[j]*d;
      if(j<n)u[j+1]+=v[j]*a;
      if(j>1)u[j-1]+=v[j]*b;
    }
    v=u;
  }
}
```

Unlike [golden two-probe coordinates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/GOLDEN_PROBES.md), which remove the determinant via a physical normalized lattice, the repeated wrapper has genuinely expanding Smith tariffs. The [norm seam and even inflation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/ARITHMETIC_MEETS_COMPOSITION.md) tracks determinant and power-of-two divisibility separately: the same separation applies to this observation chart. The [synchronized square-cycle theta](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/SQUARE_CYCLE_ACTIVATION.md) has one shared physical top edge; our triangular walk paths each need the indicated shared forward crossings, not independent copies. The [peer's exact additive block slope](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9) likewise tracks mandatory local tariffs before calculating the global quantity.

No unrestricted Chan–Pak coverage or new physical slot-polynomial realizability claim.
