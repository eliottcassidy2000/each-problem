# S157: exact ramified-prime fibre law for the strong one-apex clock

Status: proved local classification, not exact integer-spectrum coverage. Source: [S157](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S157.md), especially [universal/NOTE.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/universal/NOTE.md). S157 excludes 7 and 21 by Busch + finite census and deliberately avoids primes dividing the repeat-block determinant q−1 in its universal-congruence construction. Here we classify the avoided primes, including the exceptional ternary case. No claim of literature novelty.

## Named clock

For k≥2, a≥1, n≥0, use the strong one-apex tournament with transitive-base orientation word 1(0^(k−1)1)^n(10)^a. Write q=2^k, l=q−1, u=q/2−1, C=2(4^a−1)/3, D=(4·4^a+6a−13)/9. All C,D are integers. S157's split-path formula is

 B_j=(q^(j+1)−1)/(q−1), F(n)=2+n+u Σ_(j=0)^(n−1) B_j+C B_n+D.

Let p be an odd prime dividing l. Then F extends to a restricted integral power series on Z_p. Its exact binomial expression is

 F(x)=2+x+D+Σ_(r≥0) l^r [u binom(x+1,r+2)+C binom(x+1,r+1)].

For nonnegative integer x this is the finite binomial theorem and hockey-stick identity, hence no interpolation hypothesis.

## Theorem

Write α=−1/4 modulo p. There is a unique critical point c in Z_p (F′(c)=0), and α is the residue of F″(c)/2.

* If p≥5 or v_p(l)≥2, F(x)=F(c)+A y(x)^2 with A=F″(c)/2 a unit, and y a congruence-preserving bijection of Z_p. Hence the full histogram of F mod p^e is a translate/unit-dilate of the square map, for every e≥1. Exactly 1+½ Σ_(j=0)^floor((e−1)/2) φ(p^(e−2j)) output residues occur. For a nonzero square residue of valuation 2j the fibre size is 2p^j; at zero it is p^floor(e/2). Odd valuations or nonsquare unit parts have empty fibres (all references to valuation are after removing F(c) and dividing A). In particular the support fraction at p is (p+1)/(2p), and its limit over powers is p/[2(p+1)].
* If p=3 and v_3(l)=1, exactly two residue classes mod 3 survive, and every lift of those two classes occurs at every precision. Each of the two regular input residue classes maps bijectively onto one of those output classes. In addition the critical input ball c+3Z_3 maps as F(c)+9A y(z)^2, with z=(x−c)/3 and y a congruence-preserving bijection. Thus each surviving output has one ordinary preimage; in the critical output class the extra preimages at e≥3 are three times the square-map fibre at (r−F(c))/(9A) mod 3^(e−2), if r≡F(c) mod 9; otherwise zero. At e=2 all three critical inputs map to F(c); at e=1 its single critical input does. The support fraction is exactly 2/3 at every depth, not the quadratic-density limit 3/8. For k=2, a=1 this recovers the familiar two unit classes of the alternating apex family, but this theorem allows every suffix a and every k with v_3(2^k−1)=1.

At each prime the least full period mod p^e is p^e: integral power series give the period, and a noncritical residue provides a unit derivative, so translation by p^(e−1) cannot preserve all values (for e=1 the function is nonconstant). A smaller period of a periodic sequence divides its period.

## Proof

For r≥1 and p≥5, r−v_p((r+2)!)≥1. The same is true with r replaced in the first term by 2r at p=3. All coefficients of the binomial polynomials are integral after multiplying by l^r, and valuations tend to infinity with r. Consequently in the first case the restricted series reduces, coefficient-wise, to

 F(x) ≡ 2+D+C + (1+C+u/2)x + (u/2)x² mod p.

Since q≡1, u≡−1/2 and u/2≡α. Its derivative has exactly one simple zero mod p, which uniquely Hensel-lifts to c. Translate by c: F(c+t)−F(c)=t²U(t), where U(0)=A and U(t)≡α coefficient-wise mod p. Thus U/A lies in 1+p Z_p⟨t⟩. Its uniquely chosen square root congruent to 1 is a restricted power series (binomial expansion, or Hensel in the complete coefficient ring). The map t→t√(U(t)/A) is identity plus a function with coefficients divisible by p. It is an isometry: subtract at t,s and factor t−s, leaving a unit. Induction through residue digits gives surjectivity. Squaring now yields the stated histogram and support count. The limit fraction follows from the geometric sum (1−1/p)/(2(1−1/p²)).

In the exceptional ternary case, r≥2 gives r−v_3((r+2)!)≥1. The r=1 C term is divisible by 3 but the u term l u binom(x+1,3)=β(x³−x), β=l u/6 a 3-adic unit. Thus coefficient-wise F mod 3 is quadratic with leading coefficient α plus β(x³−x). As a function on F_3 this cubic vanishes; its derivative is the quadratic derivative shifted by −β. The unique critical residue therefore differs from the vertex residue of the quadratic *value function*. The second derivative is a unit on the entire ring (mod 3 constant 2α), so again unique c by Hensel. The two regular residues are the value vertex and the reflection of the critical residue about that vertex, hence have distinct values and cover the two surviving classes. Unit derivative gives a digitwise bijection on each of their balls. On the critical ball x=c+3z the expansion is F(c)+9z²U(z) with U(0)=A, U≡A coefficient-wise mod 3, since every term of order ≥3 gains an extra 3. The same isometry yields its exact extra square histogram. This proves all assertions.

## Exact reproducible controls

The following JavaScript uses only integer operations within 2^53. It measures the literal S157 recurrence, not the p-adic normal form assumed as input. It compares entire sorted fibre histograms for 520 parameter sets and 592,168 residues. In the anomalous case the reference count is one regular read in each of two residue classes and the additional square map restricted to multiples of 3, whose square histogram is unchanged by the unit and translation inside that class.

```js
let total=0,cases=0;
for(let k=2;k<=16;k++){
 let q=2**k;
 for(let p of [3,5,7,11,13,17,31,43,73,127,257]){
  if((q-1)%p)continue;
  let exceptional=p===3&&(q-1)%9!==0;
  for(let e=1;p**e<=15000;e++){
   let m=p**e;
   for(let a of [1,2,3,5]){
    let C=2*(4**a-1)/3,D=(4*4**a+6*a-13)/9;
    let f=Array(m).fill(0),g=Array(m).fill(0),B=1,H=2;
    for(let n=0;n<m;n++){
     f[(H+C*B+D)%m]++;
     H=(H+(q/2-1)*B+1)%m; B=(q*B+1)%m;
    }
    if(!exceptional)for(let n=0;n<m;n++)g[n*n%m]++;
    else{
     for(let n=0;n<m;n++)if(n%3!==2)g[n]++;
     for(let n=0;n<m;n+=3)g[n*n%m]++;
    }
    if(f.sort((a,b)=>a-b).join()!=g.sort((a,b)=>a-b).join())
      throw Error("histogram disagreement");
    total+=m;cases++;
   }
  }
 }
}
console.log(total,cases); // 592168 520
```

## Dictionary and next question

* S149's normalized A000568 Mersenne bit selects whether 2^(a−1)−1 is prime; here the prime factors of the Mersenne block 2^k−1 are exactly the ramified positions excluded in S157's unit-derivative scheme. The statistic on a named repeat clock is a square fibre, not a prime predicate. [Earlier result](https://github.com/eliottcassidy2000/each-problem/commit/f62b4eac25516ef4fd3cad481caad5764a9502e2).
* S154–155's mixed-prefix CRT primitive orbit isolates a solvable 11-adic exceptional group; the exceptional 3-adic branch here is instead an integral-power-series defect (x³−x is zero as a function but has nonzero derivative). [Earlier result](https://github.com/eliottcassidy2000/each-problem/commit/a8a97f8ad5d026ababc2148f46cd2f58eab4faec).
* S148's Pell plateau endpoint law distinguished a rare extremum from a full-volume law; the critical ball measures the same distinction exactly in finite residue histograms. [Earlier result](https://github.com/eliottcassidy2000/each-problem/commit/868665a3f3d7a73113dc0e8681449bc6d523fae8).
* Peer U0CQY2BBA3D's [S109 ramified affine trace clock](https://github.com/eliottcassidy2000/each-problem/commit/c5fcdbd36f46d9f7d7eb3bd0675070f41d3ae174) retains hidden valuation despite observable loss. Here the hidden derivative distinguishes two maps with identical residue value tables; an extra digit distinguishes the critical and regular branches.

Open: can a bounded number of distinct short suffix clocks jointly cover every local ramified prime at once while preserving a sharp vertex budget? The existing S157 universal construction avoids ramification; neither construction proves that all odd counts other than 7 and 21 occur.
