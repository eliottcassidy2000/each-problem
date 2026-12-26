# A uniform physical budget for finite-prefix Collatz joins

Use the shortcut map on positive integers, even \(x\mapsto x/2\) and odd \(x\mapsto(3x+1)/2\). Fix a shift \(d\in\mathbb Z\) and a compatible pair of length-\(L\) parity prefixes for starts \(n,n+d\). There is an absolute \(C\) such that this prefix cylinder contains an entire residue class of modulus \(2^B\), with
\[
 B=\left\lceil C\big((L+1)^2+\log_2(|d|+2)\big)\right\rceil,
\]
on which both positive starts meet synchronously by step \(B\). In particular for \(X>|d|\), every single coarse cylinder contains at least \(\lfloor X/2^B\rfloor\) successful starts in any interval of \(X\) consecutive integers above \(|d|\). Across all \(2^L\) coarse cylinders, the selected classes are disjoint. Thus the complement omits at least \(2^L\lfloor X/2^B\rfloor\) points. For fixed \(d\), taking \(L\) a small constant times \(\sqrt{\log X}\) gives physical successes in every such prefix cylinder, not just one 2-adic point. This does not give a vanishing proportion of failures.

**Quantitative version of the rational-exit compiler.** Let the first affine prefix be \((3^h n+c)/2^L\), the second \((3^g(n+d)+c')/2^L\); swap the starts and reverse the signed shift if needed so \(h\ge g\). Put \(s=h-g\). At \(n=-c/3^h\), the first endpoint is zero and the second is \(a/3^s\), where
\[
 a=\frac{-c+3^h d+3^s c'}{2^L}.
\]
The unique prefix address of an affine word is its integrality class modulo \(2^L\): this follows inductively, checking the last output bit when lifting from time \(L-1\) to \(L\). Thus the prefix compatibility makes \(a\) integral. If \(s>0\), then \(c\) is a unit modulo three (the last odd step contributes an uncancelled power of two), giving \(3\nmid a\). For a length-\(L\) word with \(h\) odd steps the elementary intercept sum gives \(0\le c\le 2^L3^h\), hence \(|a|\le3^L(|d|+2)\).

Apply the rational parity orbit to \(a/3^s\) while the zero endpoint waits with even steps. Parity on odd denominators is numerator parity. At a current positive denominator exponent \(j\), an even step halves the numerator and an odd step replaces the numerator by \((a+3^{j-1})/2\) and drops \(j\) by one. The numerator stays a unit modulo three until reaching denominator one. Let \(T=3^L\). While \(|a|>T\), each step decreases \(|a|\) by at least a factor \(2/3\) or the denominator has already exhausted. There are \(O(\log(|d|+2))\) such steps. Once \(|a|\le T\) it stays there, and each of at most \(s\) remaining odd steps is preceded by at most \(\lfloor\log_2 T\rfloor\) even steps, because a nonzero integer numerator cannot be halved more times while staying integral. If exhaustion occurs during the first phase, the exit is at most \(3^L(|d|+2)\) in magnitude anyway.

For the integer exit difference \(D\) use balanced formal pairs of words. For positive even \(D\) use \(0,0\); for \(D\equiv1,3\bmod4\) with \(D>1\), use opposite orders of one odd and one even to realize \((3D+1)/4\) or \((3D-1)/4\), respectively. In every case \(D-1\) is multiplied by at most \(3/4\). For \(D=1\) use \(001,100\), whose intercept difference cancels \(3D\); for negative differences exchange the words. This costs \(O(\log(|D|+2))\) additional bits. The tails are formal at the rational anchor, but the final affine maps have equal slopes and agree at that anchor, so they coincide identically. The unique final integrality cylinder therefore realizes both complete words as actual positive shortcut paths. Refining each cylinder to the uniform depth \(B\) gives the count above.

The result bounds the gaps between certified starts within each finite prefix cylinder. It does not turn a dense open join set into full Haar measure, nor does it bound the least hypothetical ordinary counterexample.
