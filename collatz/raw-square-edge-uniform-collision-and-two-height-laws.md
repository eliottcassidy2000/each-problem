# Raw square-edge occupancy: uniform collisions and the two-height law

[Lagrange's raw-edge asymptotic](https://github.com/eliottcassidy2000/math/blob/85e9e2579586b514ff9ce6c155334e3a4ec877e8/research/lagrange-collatz-raw-square-starts-height-asymptotic.md) counts starts up to X with O_epsilon(X^epsilon) error and proves a distinct-destination equivalent by fixing guards before taking the limit. We remove that order-of-limits loss. The same subpower error applies to occupancy, uniformly when one also cuts destination height.

Archive lenses, not substitutions for the proof: [S317's coalescent terminal menus](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session317_exact_anchor_atlas_20261113/README.md) separate a shared output from its incoming records; [S318's bidirectional 3/2 reservoir read](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session318_reservoir_descent_20261113/README.md) shows why the same terminal must be kept when reading two guards; [S319's dark-arc support](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/README.md) distinguishes total mass from occupied coordinates. Here that distinction is priced by a uniform quadratic norm count.

## Uniform collision lemma

By the [raw square-edge parametrization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_middle_out_square_sum_20261122/SQUARE-SUM.md#L5-L25), write q_r=4^r, A_r=q_r+3, r>=1. For each positive even m with q_r m^2=1 mod A_r, the exact edge is

    x = (q_r m^2−1)/A_r,   y = (3m^2+1)/A_r.

These are positive odd integers, and the guard of x is 2r. A single guard never has two starts with the same y. For two different guards r,s, put h=gcd(A_s,A_r), a=A_s/h, b=A_r/h. Equality of destinations gives

    a m^2−b n^2 = c,   c=(b−a)/3 != 0.

Both A's are 1 modulo 3, hence c is integral. Also gcd(ab,c)=1, since gcd(a,b)=1. Every power of a is coprime to n (in particular gcd(a,n)=1), by this same equation. Put g=gcd(m,n), so g^2 divides c, gcd(g,ab)=1, and put

    U=a m/g,   V=n/g,   D=ab,   N=a(c/g^2).
    U^2−D V^2=N,   gcd(U,V)=1.

Therefore V is invertible mod |N|. Its projective residue t=U/V mod |N| has t=0 mod a and t^2=D mod |c|/g^2. These moduli are coprime. The first residue is forced, regardless of the size or square factors of a. The second is a unit-root condition. At each odd prime power it has at most two solutions (nonzero roots lift uniquely); at a power of two it has at most four, by comparing any solution with one fixed unit root. Thus the number of compatible residues for each g is at most 4·2^omega(|c|/g^2), interpreting modulus 1 as a single class.

If D is nonsquare, two solutions with the same g and t have quotient of U+V sqrt(D) in Z[sqrt(D)] with norm 1: clear the denominator N by conjugation and use U_i=t V_i mod |N| for the two numerators. Positive distinct quotient values greater than 1 are at least 2+sqrt(3), because the integer rational part is half the sum of the quotient and its inverse and hence is at least 2. Thus each residue class has O(log X) points whenever 1<=U+V sqrt(D)<=O(X^(3/2)). This argument only uses the quotient of actual solutions; it needs no bound on a fundamental unit or regulator. For square D the integer factors (U−sqrt(D)V)(U+sqrt(D)V)=N give at most 2 tau(|N|) solutions per g directly.

For x<=X, all q_r<=3X+1 and m^2=x+y<=2X (in these edges y<=x); consequently a,b,|c|=O(X), |N|=O(X^2), and the asserted bound on U+V sqrt(D) holds. The elementary estimates tau(n),2^omega(n)<<_eta n^eta for every eta>0 bound even the sum over g^2|c by a subpower, uniformly in the guards. For tau, use e+1<=p^(eta e) for primes above a fixed threshold and absorb the bounded-prime exceptions into a constant. There are O((log X)^2) guard pairs. After assigning a smaller exponent eta and absorbing logarithms, **all unordered collision pairs together number O_epsilon(X^epsilon)**. An occupancy loss of multiplicity k−1 is bounded by the corresponding k(k−1)/2 pairs.

## Joint height and the destination constant

Let E(X,Y) count edges satisfying both x<=X and y<=Y, with X>=2,Y>=1 real, and D_occ(X,Y) count distinct y contributed by them. Let R_r=2^omega(A_r). Uniformly in Y,

    D_occ(X,Y) = E(X,Y) + O_epsilon(X^epsilon),
    E(X,Y) = sum_(r>=1) [R_r/(2 sqrt(A_r))]
                     min(sqrt(X/q_r), sqrt(Y/3)) + O_epsilon(X^epsilon).

Indeed the cutoff for m is the smaller of sqrt((A_r X+1)/q_r) and sqrt((A_r Y−1)/3). Replacing these by their unshifted versions changes the smaller bound by O(1) uniformly. The R_r even-root progressions mod 2A_r then give the stated summand with O(R_r) error per guard. Their total through q_r<=3X+1 is subpower, and the omitted main-term tail is bounded using the X leg of the minimum and the geometric q_r. The collision bound applies to every subset of the x-capped list, so its error is uniform. In particular, with Y unbounded the occupancy has Lagrange's original C sqrt(X) main term **with the full O_epsilon(X^epsilon) error**, not merely an equivalent.

As another consequence, set X=Y^2 and define

    C_dest = sum_(r>=1) R_r/(2 sqrt(3 A_r)).

For q_r<=3Y the minimum selects the Y leg. The sum of the missing portions of the Y leg for q_r>3Y is O_epsilon(Y^epsilon), by a geometric bound using R_r<<_eta q_r^eta. Reassign epsilon to absorb the earlier X=Y^2 error. Thus the number of distinct y<=Y with at least one raw square predecessor x<=Y^2 is C_dest sqrt(Y) + O_epsilon(Y^epsilon). Removing the source cutoff entirely would require a different high-guard estimate; neither this result nor the fixed-pair argument does that. This does not count events on a single trajectory and does not prove Collatz.

## Replay

```js
console.log((function(X) {
  const seen = new Map(), repeats = [], byGuard = [];
  let E = 0;
  for (let q=4, r=1; q<=3*X+1; r++,q*=4) {
    const A=q+3; let count=0;
    for(let m=2; q*m*m<=A*X+1; m+=2) {
      if((q*m*m-1)%A)continue;
      const x=(q*m*m-1)/A,y=(3*m*m+1)/A;
      if(!Number.isSafeInteger(q*m*m)||!Number.isInteger(y)|| !(x%2&&y%2) || q*y!==3*x+1)throw Error("bad edge");
      if(seen.has(y)) repeats.push([y,seen.get(y),[x,r,m]]);
      else seen.set(y,[x,r,m]);
      count++;E++;
    }
    byGuard.push(count);
  }
  return {X,E,distinct:seen.size,repeats,byGuard};
})(100000000));
```

At X=10^8 there are 2717 raw edges and 2715 destinations. The two pairs are y=427 from x=2277 and 36437 (guards 4 and 8), and y=116779 from x=155705 and 622821 (guards 2 and 4). Every replay product is below 2^53 and checked, so the integer congruences are exact in this range.
