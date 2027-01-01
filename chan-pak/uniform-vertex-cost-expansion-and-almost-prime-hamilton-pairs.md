# Uniform congruence mixing and simultaneous almost-prime Hamilton counts at exact order

**Theorem.** There exist absolute constants $c,\eta>0$ and an integer $R$ such that for **every sufficiently large $n$**, there are at least $\exp(cn)$ distinct values $H(T)$ on strong $n$-vertex tournaments with a marked vertex $v$ for which
$$
\gcd(H(T),H(T-v))=1,\qquad
\Omega(H(T)H(T-v))\le R.
$$
In fact every prime divisor of the product is $>\exp(\eta n)$. Here $H$ counts directed Hamilton paths and $\Omega$ counts prime factors with multiplicity. Both integers grow exponentially in $n$. This is an almost-prime result at each exact order, not a proof of prime values or of Chan–Pak. We do not estimate a small numerical $R$.

The mechanism is a pair of **fixed zero-cost commutators**. They remove all three phases of a variable-length transfer at once, letting ordinary congruence expansion control a positive grammar counted by vertices rather than by number of blocks.

## 1. Board and local law

Use the [three-block tournament compiler](https://github.com/eliottcassidy2000/each-problem/commit/af522d15f07bc5e40506d0dee4635f03a17f6197). Start at the triangle $(F,P)=(3,1)$. A block appends $1,3$ or $4$ zero digits and then digit 1, with vertex cost $3,5,6$, respectively. The column matrices are
$$
 A=\begin{pmatrix}6&-1\\2&-1\end{pmatrix},\quad
 B=\begin{pmatrix}20&-3\\6&-1\end{pmatrix},\quad
 J=\begin{pmatrix}37&-6\\11&-2\end{pmatrix}.
$$
At the end $F=H(T)$; deleting the last anchor $v$ leaves its spacer as a sink, so **$P=H(T-v)$** by appending that sink to each preceding path. These are odd coprime numbers since each determinant is a signed power of two and the coordinates stay odd. Each block has $F_{\rm new}\ge5F$ and $F\le P_{\rm new}\le F_{\rm new}$ for $0<P\le F$. Also $F_{\rm new}\le37F$. There are between $(n-3)/6$ and $(n-3)/3$ blocks. The full tournaments are strong; no strongness of the deleted board is claimed.

Write $V_m=\{(a,b)\bmod m:\gcd(a,b,m)=1\}$ for odd $m>1$. With the uniform distribution on words of **exact order** $n$, let $\mu_{n,m}$ be the resulting law on $V_m$. We prove for some absolute $\delta>0$
$$
 \|\mu_{n,m}-\mathrm{Unif}(V_m)\|_{\ell^2(\mathrm{counting})}\ll e^{-\delta n}
 \tag{1}
$$
uniformly in odd $m$. In particular all primitive vectors occur whenever $n$ is large and $m\le e^{\delta n/3}$. This counts words; we will remove multiplicity for the final assertion.

## 2. Uniform phase removal

Use Selberg's congruence expansion theorem in the formulation of [Lubotzky, *Expander graphs in pure and applied mathematics*, Cor. 2.13, p. 20](https://arxiv.org/pdf/1105.2389#page=20). With $L(t),U(t)$ the lower and upper unit shears, every mean-zero unit vector on $V_m$ is moved a distance at least $\epsilon>0$ by one of $L(-1), U(-1)$, uniformly in $m$. Indeed $\mathrm{SL}_2(\mathbb Z/m)$ acts transitively (complete a primitive column by Bézout), so functions lift to the group by evaluation on the orbit, with the same normalized norms. The distance for a generator equals that for its inverse. Use the usual unitary permutation representation sending $\delta_v$ to $\delta_{gv}$.

In the free group on our matrices set
$$ L_* = B^{-1}J = 2L(1/2),\qquad U_* = A^{-1}BJ^{-1}A = \tfrac12 U(1/4),\quad
 R_* = U_*^{-6} L_*^2 U_*^{-16} A .$$
Over the dyadic rationals, $R_*$ is an invertible scalar multiple of $\operatorname{diag}(-1,1)$ (scalar a power of two up to sign). Consequently
$$ [R_*,L_*]=L(-1),\qquad [R_*,U_*^2]=U(-1),\qquad [g,h]=ghg^{-1}h^{-1}.$$
The two words are independent of $m$. Attach any phases to $A,B,J$, and the inverse phases to inverse letters. Both commutators are unchanged. If each phased matrix moved a unit vector by at most $b$, either commutator would move it by at most $Cb$ for a fixed word-length bound $C$, by telescoping and unitarity. Thus one phased generator moves any mean-zero unit vector by at least $\epsilon/C$. The inverses here are comparison operators only; no reverse digit is used in a board.

## 3. Exact vertex cost

Put $K(z)=z^3 A+z^5B+z^6J$, now using permutation operators. The coefficient of $z^{n-3}$ in $(I-K(z))^{-1}\delta_{(3,1)}$ counts words by terminal vector. Let $r\in(0,1)$ solve $r^3+r^5+r^6=1$. If $z=re^{it}$ and $f$ is a mean-zero unit vector,
$$
 \operatorname{Re}\langle (I-K(z)) f,f\rangle
 =\tfrac12\sum_{(s,G)=(3,A),(5,B),(6,J)} r^s\|e^{ist}Gf-f\|^2
 \ge \tfrac12 r^6(\epsilon/C)^2 .
$$
This is a singular-value bound even without normality. It persists with half the constant on a fixed annulus about $|z|=r$ by the operator norm triangle inequality. Inside $|z|<r$ the geometric series converges. Hence on the mean-zero space the coefficient norm is $O((r+\xi)^{-(n-3)})$ for an absolute $\xi>0$ by Cauchy's formula. On constants the scalar function is $1/(1-z^3-z^5-z^6)$, with a simple pole at $r$ and no other pole of that modulus by coprimality of costs. Total word count is asymptotic to a positive constant times $r^{-(n-3)}$. Division proves (1), with either parity of $n$.

## 4. An elementary two-coordinate sieve

For odd squarefree $d$, (1) and Cauchy–Schwarz give
$$
 \Pr(d\mid FP)=g(d)+O(d e^{-\delta n}),\qquad
 g(d)=\prod_{p\mid d}\frac{2}{p+1}.
$$
Indeed modulo $p$ the two punctured coordinate axes contain $2(p-1)$ of $p^2-1$ points, and CRT gives independent coordinates across primes in the uniform comparison model.

Here are details to keep the sieve level explicit in terms of $\delta$. For $z=e^{\eta n}$ partition odd primes $\le z$ into blocks $I_j=(z^{2^{-j-1}},z^{2^{-j}}]$, $j\ge0$, omitting empty blocks. There are $O(\log n)$ blocks. We use
$$
 \sum_{p\in I_j}g(p)\le B_0,\qquad
 \prod_{3\le p\le z}(1-g(p))\gg(\log z)^{-2}
$$
for primes in the product. The first follows by partial summation from the elementary Chebyshev bound $\theta(t)=\sum_{p\le t}\log p\ll t$ (primes in $(a,2a]$ divide $\binom{2a}{a}$, then sum dyadically). For the second, $1-2/(p+1)\ge(1-1/p)^2$. The Euler product of $(1-1/p)^{-1}$ through $z$ is $O(\log z)$ by comparison with $\zeta(1+1/\log z)\le1+\log z$: the log ratio costs $O(\sum_{p\le z}\log p/(p\log z))=O(1)$ by the same Chebyshev estimate.

Let $X_p$ indicate $p\mid FP$, and $Y_j=\prod_{p\in I_j}(1-X_p)$. Use the even inclusion-exclusion truncation $U_j$ through degree $b_j=2(b+j)$ and let $E_j$ be the unsigned next elementary symmetric sum. Pointwise $0\le Y_j\le U_j$ and $U_j-Y_j\le E_j$. Consequently
$$
 \prod_j Y_j\ge \prod_j U_j-\sum_j E_j\prod_{i\ne j} U_i .
 \tag{2}
$$
In the independent Bernoulli model with means $g(p)$, each $\mathbb E U_j\ge \mathbb E Y_j\ge e^{-2B_0}$ since $g(p)\le1/2$, and $\mathbb E E_j\le B_0^{b_j+1}/(b_j+1)!$. Fix $b$ so large that the sum over $j\ge0$ of these latter bounds times $e^{2B_0}$ is below $1/2$. By block independence the expectation of the right side of (2) is then $\gg(\log z)^{-2}$.

Every monomial on that side involves a squarefree $d\le z^{D}$, $D=\sum_{j\ge0}(b_j+1)2^{-j}<\infty$. Its coefficient is at most one in absolute value: a support either fits all even cutoffs or exceeds exactly one by one. Thus the true expectation differs by $O(z^{2D}e^{-\delta n})$. Choose $0<\eta<\delta/(4D)$. At least a constant times $n^{-2}$ of the words have no prime divisor of $FP$ up to $z$ (2 never divides). Since $FP\le 9\cdot37^{2n}$, these have uniformly bounded $\Omega(FP)$.

Finally take $m$ a power of 3 in $[e^{\delta n/3},3e^{\delta n/3}]$. Any **single integer** $F$ has word probability at most that of its residue, at most $m/|V_m|+O(\sqrt m\, e^{-\delta n})\ll e^{-\delta n/3}$ by (1). Thus at least $\gg n^{-2}e^{\delta n/3}$ distinct Hamilton counts survive, as asserted.

## Finite checks

The code verifies the exact commutators and the thresholds for full support modulo $3,5,7,9,15,21,25,35$: respectively $32,38,38,40,52,53,55,60$ vertices. Three consecutive full orders suffice to continue forever by appending the invertible cost-3 block. These checks do not substitute for the uniform expansion theorem.

~~~python
from fractions import Fraction as Q
from collections import Counter
from math import gcd
A,B,J=(6,-1,2,-1),(20,-3,6,-1),(37,-6,11,-2)
def mul(X,Y):
 a,b,c,d=X; e,f,g,h=Y
 return a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h
def inv(X):
 a,b,c,d=X
 return tuple(Q(x,a*d-b*c) for x in (d,-b,-c,a))
def prod(*w):
 t=(1,0,0,1)
 for a in w:t=mul(t,a)
 return t
def comm(R,X):return prod(R,X,inv(R),inv(X))
L=prod(inv(B),J)
U=prod(inv(A),B,inv(J),A)
R=prod(inv(U),inv(U),inv(U),inv(U),inv(U),inv(U),L,L,*([inv(U)]*16),A)
assert R[0]==-R[3]!=0 and R[1]==R[2]==0
assert comm(R,L)==(1,0,-1,1)
assert comm(R,prod(U,U))==(1,-1,0,1)
for m in [3,5,7,9,15,21,25,35]:
 p=[Counter() for i in range(130)]
 p[3][(3%m,1)]=1
 S={(a,b) for a in range(m) for b in range(m) if gcd(a,b,m)==1}
 last=3
 for n in range(4,len(p)):
    for k,(a,b,c,d) in [(3,A),(5,B),(6,J)]:
        if n-k<3:continue
        for (x,y),t in p[n-k].items():p[n][((a*x+b*y)%m,(c*x+d*y)%m)]+=t
    if p[n].keys()!=S:last=n
 print(m,len(S),last+1)
~~~
