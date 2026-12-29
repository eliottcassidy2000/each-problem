# A genuine class-number observer on the Paley tournament
Source [kind-pasteur:2026-03-20:S1](https://github.com/eliottcassidy2000/math/commit/729324904ca035c2fb95797c2de3b76740d5ad7d). The PTBW analogy suggested relating class numbers to Paley Hamilton counts, but the most direct exact link is a *named* vertex moment, not the unlabeled adjacency spectrum.

Let p>3 prime, p≡3 mod4, χ the quadratic character of F_p, S=Σ_{a=1}^{p−1} aχ(a). The standard Dirichlet class-number formula is h(−p)=−S/p. In the Paley tournament i→j iff χ(j−i)=1, the weighted signed out-neighborhood of root 0 using labels 1..p−1 is exactly S. Thus h=(p−1)/2−(2/p)Σ_{χ(a)=1} a.

Further let A=Σ_{a=1}^{(p−1)/2}χ(a), the signed out excess on the marked lower semicircle. Doubling permutes nonzero residues and χ(2a)=χ(2)χ(a). Consequently
```
S=χ(2)[2S−pΣ_{a>(p−1)/2}χ(a)]=χ(2)(2S+pA),
A=(2−χ(2))h(−p).
```
The last equality uses χ(−1)=−1. This proves an exact 1-versus-3 multiplier depending on p mod8, not an approximate L-function resemblance. Example p=7,11,19,23,31,43,47,59,67,71,79,83,163: h=1,1,1,3,3,1,5,3,1,7,5,3,1 and A=1,3,3,3,3,3,5,9,3,7,5,9,3. The marked order matters. All regular tournaments have c₃=p(p²−1)/24, so unmarked triangle count cannot recover this class-number signal. The p=3 root-of-unity factor is exceptional in the Dirichlet formula.

**Independent scoped Hamilton residue check p=23.** All oriented arcs lie in one orbit under translations and square multipliers (the Paley affine action). Thus H=p(p−1)/2 times the number of Hamilton paths beginning 0,1. Exact subset DP over the remaining 21 vertices, storing residues modulo 3, gives the anchored count 0 mod3, with 72,294,811 nonzero-state transitions. Hence the archived h(−23)=3 divisibility observation is correct at that particular prime; it proves no all-p theorem. Replay: set dp[{v},v]=χ(v−1)==1 for v=2,...,22 then dp[S∪{w},w]+=dp[S,v] whenever w∉S and χ(w−v)=1, mod3; sum endpoints at full set. The affine factor is 253. This checks exactly the claim the archived table left blank, without needing the entire huge integer.
