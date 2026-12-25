# Constructive absolute overshoot O(Y^(2/5)) for strong unit-apex tapes

This sharpens the [earlier O(√Y) mesoscopic consequence of the tape count](https://github.com/eliottcassidy2000/each-problem/commit/e7c9f741c6aa7d7437f33fff93143ee65c601748). It is an absolute counterpart to [the shared-middle modular selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798227340928419), not a way to realize the residue and the short absolute window simultaneously.

**Theorem.** For every sufficiently large real Y there is a strong one-apex tape of length log₂Y+O(1), with its actual integer Hamilton path count H satisfying Y≤H≤Y+O(Y^(2/5)). The tape can be constructed with O(log Y) elementary arithmetic operations (or two binary searches and O(log Y) evaluation work). All constants are absolute.

## Exact integer rectangle

Use the clock F of the preceding note, and let Q_l be reverse complement on l bits, including initial zeroes. The inversion-pair formula for F is invariant under reverse complement: positions of an ordered zero-low/one-high pair reverse and complement, and the separation (including the adjacent-edge bonus) is unchanged. Splitting into a high prefix a and a low l-bit block c with q=Q_l(c) gives exactly
```
F(a·2^l+c)=a q+F(a)+F(q)−1+(a mod 2)(q mod 2).
```
Indeed cross inversion weights multiply and only the adjacent cross-boundary bonus remains.

Take B=2^k, D=2^floor(k/5), and ε∈{0,1}. Set l=k+ε, a=Du, q=2^ε Dv, and c=Q_l(q). For large k, D is even. The tape starts at 1 and ends at 0 if both Du,Dv are in [B/2,B). Inducting in the zero-appending recurrence gives F(Du)=(D−1)u+F(u)+(u mod 2). Hence exactly
```
F(a·2^l+c)
 = 2^ε D²uv + (D−1)(u+v) + εDv −1
   + F(u)+F(v)+(u mod 2)+(v mod 2).
```
The last four terms are nonnegative and O(B/D) uniformly on the stated range, since F(w)≤w+1 by its recurrence.

## One antidiagonal and two rounding budgets

Choose the dyadic scale 2^ε B² with Y/(2^ε B²) in [1/3,2/3]; such scales run through the consecutive powers of two. Write u=m+j,v=m−j and let P(m,j) denote the first line of the displayed expression (through −1). Choose the least positive integer m with P(m,0)≥Y. Then m=(B/D)√(Y/(2^ε B²))+O(1), so m is separated from both endpoints of [B/(2D),B/D) by a fixed fraction of B/D. Also 0≤P(m,0)−Y=O(BD). Now increase j from zero until the next step would put P below Y. The decrement from P(m,0) equals 2^ε D²j²+εDj. Thus j=O(√(B/D)), small compared with the endpoint margin, and the last gap above Y is at most the next decrement increment:
```
0 ≤ P(m,j)−Y = O(D²(j+1)+D) = O(B^(1/2)D^(3/2)).
```
The actual nonnegative recurrence residual adds O(B/D). D≍B^(1/5) balances the two errors at O(B^(4/5))=O(Y^(2/5)). Both m and j are obtained by monotone searches on their quadratic principal terms; the binary recurrence then gives the exact height and the literal tape. No distributional approximation is used.

## Finite constructive replay

Across 31 dyadic ranges 2^12,…,2^42 with 1,024 grid targets each, 31,638 were within the admissible prefix bounds for the formula; on every one the literal inversion sum reproduced the exact formula and was at least the target. The remaining checks were at small scales where the asymptotic interior margin need not yet dominate. In the admissible grid the largest observed normalized overshoot was <5.77 in units of Y^(2/5), not a claimed best all-scale constant. The principal terms were checked by integer comparisons following the initial square-root bracketing.

```javascript
(Y)=>{let W=1;while(Y/W>2/3)W*=2;return W}
function F(x){let y=1;while(x){let a=Math.floor(x/2);if(x%2===0)y+=a+(a&1);x=a;}return y}
function rc(x,l){let y=0;for(let i=0;i<l;i++){y=2*y+1-x%2;x=Math.floor(x/2)}return y}
function build(Y){const e=Math.log2(Bsig(Y)),odd=e%2,k=(e-odd)/2,B=2**k,D=2**Math.floor(k/5),g=2**odd,lam=2*(D-1)+odd*D;const P=(m,j)=>g*D*D*(m*m-j*j)+lam*m-odd*D*j-1;let m=Math.floor(Math.sqrt(Y/g)/D);while(P(m,0)<Y)m++;while(m>0&&P(m-1,0)>=Y)m--;let j=Math.floor(Math.sqrt((P(m,0)-Y)/g)/D);while(P(m,j+1)>=Y)j++;while(P(m,j)<Y)j--;const l=k+odd,a=D*(m+j),q=g*D*(m-j),p=a*2**l+rc(q,l);if(!(a>=B/2&&a<B&&q>=g*B/2&&q<g*B))return null;const h=F(p);if(h!==P(m,j)+F(m+j)+F(m-j)+(m+j)%2+(m-j)%2)throw Error("identity");return {a,q,p,h};}
```

Archive lenses: [Pell parabolic selector](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/square-triangular-pell-pythagorean-clock-compiler-synthesis-codex-20260812.md) suggests using the quadratic antidiagonal instead of average counts; [outer dominance-dodge](https://github.com/eliottcassidy2000/math/commit/1535f6ebe5240452cff20e769822c225aee827f0) keeps the leading motion and bounded residual separate; [cover–congruence translator](https://github.com/eliottcassidy2000/math/commit/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b) suggests imposing a literal low-bit congruence before optimizing the geometric budget.
