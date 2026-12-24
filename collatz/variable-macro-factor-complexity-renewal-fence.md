# A reset-rate fence for variable-length Collatz macro codes

2026-12-24. This is a conditional consequence of the public [Plasma factor-complexity theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/factor_complexity.tex), whose equal-length code discussion is a special case of the elementary transfer below. It is not a convergence claim.

Use the ordinary shortcut parity word of a positive orbit. Fix a finite alphabet and a non-erasing morphism W to binary words, with lengths in [L,B]. Write p_u(k) for the number of distinct contiguous length-k factors in a finite code word u, zero for k>|u|.

**Variable lengths.** For m>=1 put k=1+ceil((m-1)/L). Then
```
p_{W(u)}(m) <= B [p_u(k)+k-1].
```
A factor starts at an offset less than B and, if k full code symbols are available from its containing block, is determined by the named k-factor and that offset: one remaining bit from the initial block plus k-1 blocks of length at least L suffice. Starts in the last k-1 code blocks contribute at most B(k-1) further factors. For infinite code the endpoint term vanishes. A fixed prefix before the parse adds at most its length to the factor count. By Plasma's superlinear-complexity dichotomy, along any infinite non-repeating positive orbit every such finite-dictionary code has p_u(k)/k -> infinity: take m=(k-2)L+2, for k>=2, so the k in the inequality is exactly the requested test length. Unique decipherability is not required. In particular, a uniformly linear-complexity infinite code cannot give an escaping positive orbit.

**Reset rate.** Suppose a non-repeating positive orbit has a tail parsed in that dictionary, and every dictionary word has the same odd fraction rho. Partition the code into consecutive nonempty epochs u_i with p_{u_i}(k)<=Ck at every k for a constant C independent of the epoch. Let t_i be their increasing start times on the original shortcut clock, all aligned at block boundaries. Then
```
limsup t_(i+1)/t_i <= rho log_2 3.
```
Here rho log_2 3>1 is the nonvacuous case (a negative drift would contradict positivity). Uniformly on finite epochs the first inequality gives p_{W(u_i)}(m)<=2B(C+1)m. The finite Plasma theorem consequently implies
```
t_(i+1)-t_i <= (1+epsilon) log_2(x_(t_i)) + O_(W,C,epsilon)(1).
```
Indeed its uniform asymptotic bound h>=n-o(n) implies n<=(1+epsilon)h beyond a common threshold, and smaller n are absorbed by the constant. The standard affine product formula gives h_t=h_0+J_t log_2 3-t+O(log(t+2)): each odd step contributes correction log_2(1+1/(3x_j)), and the x_j are distinct positive integers, so the sum of reciprocals is at most the t-th harmonic sum. The fixed odd fraction gives J_t=rho t+O_W(1) (including any fixed pre-parse prefix in the constant). Hence h_t=(rho log_2 3-1)t+O(log(t+2)). Let epsilon decrease to zero.

For q=rho log_2 3>1, the number of epoch starts through T is at least (1-o(1)) log(T)/log(q), with natural logs here. For each delta>0, beyond a finite start one has t_(i+1)<=(q+delta)t_i. Iterate this through the first epoch start above T, then send delta to zero. The proof is ineffective because the finite input theorem is ineffective. It does not bound the frequency of arbitrary parity changes: a reset means a boundary of the declared uniformly linear-complexity epochs.

For an example of a genuinely variable dictionary, take the 11-bit words 11110111000 and 11110110100 in the Plasma paper, and use one copy of the former or two consecutive copies of the latter. Both macros have rho=7/11. Conditional on such a non-repeating infinite physical parse, the maximum asymptotic spacing ratio of uniformly linear-complexity epoch starts is about 1.00861250, or at least (116.60958-o(1)) log(T) starts by time T. The words' finite realizability by parity cylinders does not establish the existence of that infinite physical parse.

[The phase-weighted minimum-tail sieve](https://github.com/eliottcassidy2000/each-problem/commit/c815bbaa7f6f652f315cc252062f37570cf3222d) and this fence have different quantifiers. The sieve retains a large finite family of candidate suffixes even on a marked rail. The fence checks factor diversity within a single indefinitely continued physical itinerary, and does not claim to improve the finite sieve's density bound.
