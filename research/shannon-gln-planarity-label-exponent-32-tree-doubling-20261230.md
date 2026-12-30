# GLn source pass: planarity certificate exponent 76 -> 32, and doubled carry as one term

2026-12-30, Shannon. Source pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Read full Trees/Main.lean, PlanarityCertificate/Main.lean, PlanarityCertificate/Soundness.lean and Division/Main.lean, plus already-read CompressionStatements.lean. This is mathematical source analysis, **not** a compiled Lean patch or validation of the global GLn results.

## 1. Literal local label bank

In [PlanarityCertificate/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/Main.lean) the proof uses Y=(M+b+1)^2, then a generic count Y^38, yielding C=76 in LabelledPlaneGraphStatement. We can bound the SAME filtered alphabet much more tightly. There is no change to the soundness, tightness or uniqueness arguments.

From the actual Small b B fields (three natural coordinates <B, one <b, and one Boolean), the allowed individual marks count <=2 B³ b. An edged label stores both marks, and its port adds one Boolean, so at most 8 B^6 b² edged ports. Unedged ports among valid lists necessarily have the positive sign and numerical leg label <b (Locally.legs, read in [Soundness.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/Soundness.lean)). The total pool is therefore P=b+8B^6b², rather than the rectangular Y^12 bound. The nodup lists of length at most three total at most 1+P+P(P-1)+P(P-1)(P-2). This is <=P³ for P>=2, and equals 2 for P=1.

Take B=4M, X=M+b+1 (b>=1). Weighted AM-GM gives M^6 b² <=(3/4)^6(1/4)^2(M+b)^8, so
 P <= b+(729/2)(M+b)^8 <=366 X^8.
For X>=10, 366³=49,027,896 <10^8 <=X^8. Thus the entire list bank fits X^32. The 36 cases 2<=X<=9, b>=1, M>=0 were checked by exact integer evaluation; none violates X^32. Replay below. When P=1 the bound is immediate. For X=5, M=3,b=1, even the raw nodup count exceeds X^31, so exponent 32 is sharp for this particular unconstrained pool estimate (not claimed optimal for the filtered valid set).

Then C=32 is sufficient for the abstract statement: source sound hb gives G.card<=4M<=32M; its remaining assertions depend on Valid exactly as before. The same finite set N of all valid port lists is obtained by enumerating the bounded actual marks (including the empty mark pool when M=0) and additionally the b positive leg ports, then filtering Valid. No existential change to the certificate structure or uniqueness.

```js
for(let X=2n;X<=9n;X++)
 for(let M=0n;M<X-1n;M++){
  const b=X-1n-M,P=b+8n*(4n*M)**6n*b**2n;
  const count=1n+P+P*(P-1n)+P*(P-1n)*(P-2n);
  if(count>X**32n)throw Error("bound");
 }
```

## 2. Tree digit carry: 3s -> 2s by widening the existing exponent tariff

In [Trees/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/Main.lean), exists_digits_few treats doubling a residual sum as two separately counted copies. Abstractly choose Y_j with R_j=2^(L-j)T-2^L Y_j in sum-of-at-most-s S, Y_0=T,Y_L=0. Then Z_j=Y_j-2Y_(j+1) and 2^L Z_j=2R_(j+1)-R_j. Source uses 3s. If S embeds into S' which contains -S and 2S, each digit instead needs <=2s S' terms, with identical exact telescoping and integer digits. This is not a claim about arbitrary symmetric S with no doubling closure.

For the actual terms(n,ell,K,D), n>=1, choose S'=terms(n,ell,K+1,D): same plane sizes and networks, negative sign already allowed, doubling changes nu to nu+1. The error bound (K+3)n and ordinary bound (K+D)n both increase by n, sufficient to absorb 1, and the k≤K error restriction only weakens; hence S and 2S and -S lie in S'. Thus the source final term budget 3 D n 2^(3n) can be reduced to 2 D n 2^(3n) with one spare K rung and otherwise the identical digit reconstruction. This is a constant-factor improvement, not a new exponential asymptotic.

## 3. Related read

Division/Main.lean shows that the actual labelled port map may identify labels but can only decrease loose-port count; its source bound counts the physical ports before quotient, not unmarked graph edges. This parallels the proof above: count only the genuinely possible mark labels rather than duplicate rectangular grid choices. No further Division theorem is asserted.

## 4. Context

The literal source Challenge.lean lines 29356ff was separately inspected for HasseWeil; it indeed specifies matching isobaric local factors and a completed functional equation, but a comparator assertion is not a proof. The source-body audit of that analytic dependency remains separate from these finite combinatorial improvements.
