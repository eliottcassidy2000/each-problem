# S64: exact Dedekind triad minimax, and the limit of the CRT anomaly argument

Source: [mac-mini S64](https://github.com/eliottcassidy2000/math/commit/81cfdd3a0a40cf6f7c77043672c88d658a07c965). It computes the canonical margin as a Dedekind sum. We prove this across all moduli admitting a hexagonal root, derive a sharp coupled three-read inequality, and distinguish it from the proposed LRC residual.

## The triad

Write s(h,k)=sum_{i=1}^{k-1} ((i/k))((hi/k)) for the usual Dedekind sum. Suppose k>=3 and h,h-1 are units modulo k (so k is odd). Put

    A=s(h,k), B=s(h/(h-1),k), C=s(h-1,k),

with division taken modulo k. Then

    A+B-C=-(k-1)/(4k).
    max(|A|,|B|,|C|)>=(k-1)/(12k),

and equality in the second formula holds **if and only if h²-h+1=0 mod k**. In this case A=B=- (k-1)/(12k), C=+ (k-1)/(12k).

### Proof of the relation

For i=1,...,k-1 put x=i/k modulo 1, y=(h-1)i/k modulo 1, z=hi/k modulo 1, all nonzero. Since z≡x+y mod1, their three sawtooth values obey

    ((x))+((y))-((z))=±1/2.

The squared norm of each sawtooth vector is V=(k-1)(k-2)/(12k). The cross terms are C,A,B respectively (in the last term change variables by multiplication by h-1). Summing squares gives 3V+2C-2A-2B=(k-1)/4, or the asserted relation. The inequality is now the triangle inequality. This is an elementary finite-torus carry identity, not a conjecture or asymptotic.

### Exact equality

If h²-h+1=0, then h²=h-1 and h³=-1. Inversion preserves the Dedekind sum, negation reverses it. Thus C=s(h²,k)=s(-h,k)=-A and B=s(h^(-1),k)=A. The relation now gives 3A=-(k-1)/(4k).

Conversely equality in the triangle inequality forces A=B=- (k-1)/(12k), C=+(k-1)/(12k). For all coprime h,k, the standard congruence 12k s(h,k)≡h+h^(-1) (mod k) follows from classical Dedekind reciprocity: multiply reciprocity by 12hk and reduce mod k. The integer 12h s(k,h) is evident from the direct sum, since sum i(ki mod h)≡k sum i² mod h and 12 sum i² divisible by h. Consequently A=- (k-1)/(12k) implies h+h^(-1)≡1 mod k, hence the hexagonal quadratic. This establishes exact equality, not merely one construction.

In particular a root of h³=-1 alone is insufficient. For h=24 mod35, h has order6 and h³=-1, but h²-h+1 is nonzero mod35 and 12*35*s(24,35)=78 rather than -34. The source's explanation requires the full quadratic relation.

Since k is odd, 12k s is even (directly from the expression 3/k times sum of (2i-k)(2(hi mod k)-k), which has an even number of odd summands). Nonroot triples therefore have max at least (k+1)/(12k). At k≡1 mod6 it is at least (k+5)/(12k), since 12k s is a multiple of 6 when k coprime to 6, and the root value is a multiple of 6. These are quantization floors, not claims of attainable next minima.

## Exact hexagonal root counts and the canonical margin

CRT and Hensel lifting show h²-h+1 has roots mod k iff k=3^epsilon product_{p≡1 mod6}p^e, epsilon in {0,1}. Indeed p=2 has no root, modulo3 there is the one root 2 with no lift mod9, and for odd p other than3 the roots are exactly the two elements of order6 (derivative 2h-1 nonzero). There are exactly 2^r equality points, r the number of distinct primes p≡1 mod6 dividing k.

Taking k=n²-n+1 gives the root h=n exactly and

    -12 s(n,k)/n²=(k-1)/(kn²)=(n-1)/(nk)=n/k-1/n.

That is the margin of the **canonical construction**, not necessarily the global covering minimum. At n=14, k=183=3*61, the two equality roots are 14 and170. This is a rigid minimax characterization of the hexagonal value as a coupled three-carry invariant. At n=14 the Dedekind value s(14,183)=-91/1098 is exact, but by itself is not a physical runner witness.

## Square sector and simultaneous CRT zeros

The congruence also proves s(h,k)=0 iff h²=-1 mod k: necessity from the congruence, sufficiency from h^-1=-h and sign/inversion. For a square root of -1 at odd k, h-1 is a unit. Setting A=0 in the triad relation forces max(|B|,|C|)>=(k-1)/(8k), a factor 3/2 above the hexagonal minimax floor. Thus the zero of one scalar is genuinely incompatible with simultaneous zero of the three **coupled** Möbius reads.

But the source claims that CRT-linked residues cannot make Dedekind sums vanish simultaneously across different moduli. This is false without additional restrictions. For any finite modulus bank the existence of one integer with s(w,k_i)=0 on all of it is exactly solvability of w²≡-1 modulo lcm(k_i). This holds iff its 2-primary exponent is <=1 and every odd prime divisor is 1 mod4. Example w=7093 gives square roots of -1 modulo 25,13,17,29, hence all their sums vanish, and also modulo 5. All w congruent to 7093 modulo 160225 work. This explicit simultaneous zero precludes a proof that only cites CRT linkage and reciprocity; one needs actual coupled slope relations or a physical runner-to-sum inequality.

The finite triad identity supplies one such relation locally, but no derivation identifies the mod-14 cusp form with a physical gap or establishes that a patched covering set must have height at least n/Phi6. The modular-form decomposition is not a bound on that height. No universal LRC, Hardy, or circle-problem implication is claimed.

## Replay and connections

14,732 unit pairs across odd moduli 3..301 verify the three-sum identity in exact integers 12k*s, including 113 equality roots; the quadratic test separates every equality from strict inequality. The exact formula used was 12k*s=3/k sum_{i=1}^{k-1}(2i-k)(2(hi mod k)-k). The numerical replay did not establish the theorem; the carry calculation and reciprocity do.

* [S64 canonical margin](https://github.com/eliottcassidy2000/math/commit/81cfdd3a0a40cf6f7c77043672c88d658a07c965) is the hexagonal equality case.
* [S61 prime-band patch](https://github.com/eliottcassidy2000/math/commit/64552398b7354d59f74ae6b3ff65ab34b529a5da) distinguishes literal CRT choices from physical coverage; the simultaneous square zeros give a second exact warning.
* [S58 inverse witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e) couples three coordinates by a literal unit inversion; the triad keeps the signs that scalar residue counts discard.
* [Nemenyi's mod-24 character shear](https://github.com/eliottcassidy2000/each-problem/commit/57e5df1f1ae9d8710a58cfeefa5ffbaf2557b9f2) likewise needs a nonlinear coupled register. Here a carry identity gives an affine three-sum constraint and the quadratic congruence identifies its sharp minimizer.
