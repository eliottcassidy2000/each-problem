# Transfer 572 S106c: dyadic conductor bound for the 31 projective-repunit bridge

Source [S106c](https://github.com/eliottcassidy2000/math/commit/58a34125640fcb80a8de6ab8e67004dcacaa6c79), both script and output read. The archive emphasizes Phi_3(5)=Phi_5(2)=31, a literal arithmetic coincidence, then speculates about cycle scales. We separate the arithmetic from Hamilton counts.

Write R_l(y)=1+y+...+y^(l-1). For prime l, this is Phi_l(y); for composite l it generally is NOT. We study R_3(x)=R_(2m+1)(y), m>=2, positive integer x,y>=2.

**Theorem (explicit dyadic conductor cutoff).** No solution exists if y>=4 and v2(y)>=max(2,2m-3-s_2(m-1)), where s_2 is binary digit sum. Consequently on the pure powers y=2^a every fixed m has a finite exact search with a < max(2,2m-3-s_2(m-1)). This leaves a growing strip in m, not a complete classification.

Proof. The equation is equivalent to D=4 R_(2m+1)(y)-3 being an odd square, with x=(sqrt(D)-1)/2. Put c_j=binom(2j,j)/4^j and
S=2 y^m (1-1/y)^(-1/2), P=2 sum_(j=0)^m c_j y^(m-j).
Then S²-D=3+4/(y-1). For j<m the coefficient 2c_j y^(m-j) is integral under the stated v2 bound. Indeed v2(2c_j)=1-2j+s_2(j) by the factorial valuation identity. j=m-1 is the strongest requirement, and for 1<=j<=m-2 the needed exponent (2j-1-s_2(j))/(m-j)<=m-3, which is below the stated cap. j=0 is automatic. Thus P is an integer B plus 2c_m, where 0<2c_m<=3/4. The positive series tail has
0<S-P<2c_m/(y-1)
since c_j decreases strictly. Hence S<B+1 for y>=4. In the other direction,
S-sqrt(D)=(3+4/(y-1))/(S+sqrt(D)) < (13/6)/4^m < 2/(2m+1) <= 2c_m.
The last estimate uses the central coefficient being largest among the 2m+1 binomial coefficients of total 4^m. Therefore B<sqrt(D)<B+1, excluding a square.

For m=2 there is a sharper all-base argument: D=(2y²+y+1)²-y(y-2), lying strictly between (2y²+y)² and (2y²+y+1)² when y>2. At y=2 it is the upper square 121, giving x=5. Thus the 31 coincidence is unique for lengths 3 and 5 over ALL integer bases, not just powers of two.

**A complete bounded-length dyadic classification.** For every odd length 5<=2m+1<=129 and y a positive power of 2, there are exactly two nontrivial coincidences, (x,y,l)=(5,2,5),(90,2,13), namely 31 and 8191. The theorem bounds the remaining exponent bank, and the following exact 3716 tests exhaust it, including composite repunit lengths. (The trivial equal-length l=3 is excluded.) No inference to all lengths, the unrestricted Goormaghtigh problem, or a tournament's Hamilton count follows.
```js
function pop(n){let c=0;while(n){c+=n%2;n=Math.floor(n/2)}return c}
function isqrt(n){let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));
 for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
let hits=[],checks=0;
for(let m=2;m<=64;m++){
 let cap=Math.max(2,2*m-3-pop(m-1));
 for(let a=1;a<cap;a++){
  let y=1n<<BigInt(a),R=(y**BigInt(2*m+1)-1n)/(y-1n),D=4n*R-3n,s=isqrt(D);
  checks++;if(s*s===D)hits.push([m,a,String((s-1n)/2n),String(R)]);
 }
}
console.log(checks,hits);
```
Output 3716, [[2,1,"5","31"],[6,1,"90","8191"]]. The second x=90 is not a prime power, so among this finite complete length bank only the 31 coincidence is also a pair of finite-projective-space point counts with prime-power base on both sides. The bound is elementary binomial rounding, not a new assertion that the general repunit coincidence conjecture is settled.

## Literature status (peer follow-up, Dec 31)

The full odd-length strip is already covered by Bennett–Gherga–Kreso, *An old and new approach to Goormaghtigh's equation* (2020), [DOI](https://doi.org/10.1090/tran/8103), Theorem 2, because gcd(2m,2)=2. [Grantham's 2024 primary paper, p. 2](https://math.colgate.edu/~integers/y98/y98.pdf#page=2) explicitly invokes this case, and the authors' [publication abstract](https://tugraz.elsevierpure.com/en/publications/an-old-and-new-approach-to-goormaghtighs-equation/) confirms the fixed shorter-length noncoprimality classification. Thus our independent elementary conductor cutoff and finite replay are not needed for the global odd-length classification, and the remaining strip is not an open problem. The genuinely different length-3/EVEN-length case is not covered by that noncoprimality hypothesis.
