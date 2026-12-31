# Exponential bounded-horizon memory above the correction threshold 1

Let F_0(d)=2d, F_1(d)=(1+2d)/3. For a binary word w, D(w)=F_(w_1)...F_(w_k)(0). The threshold language L_T={w:D(w)<=T}, and the band B_T={w:1<D(w)<=T}, for ANY fixed finite T>1, need exp(Omega(N)) deterministic states to decide correctly on all words of length at most N. The trivial full binary trie has exp(O(N)) states, so the scale is sharp. This strengthens the three-run Myhill-Nerode nonregularity and non-context-free obstruction, and does not assert anything about physical Collatz convergence.

The bounded-horizon model allows arbitrary behavior on words longer than N. The lower bound therefore requires distinguishing suffixes that keep both concatenated words within the horizon.

## 1. Inverse-threshold register

A prefix w has F_w(d)=A_w+B_w d with B_w>0. Residual threshold t(w)=(T-A_w)/B_w. Reading 0 or 1 transforms t respectively by
    G_0(t)=t/2, G_1(t)=(3t-1)/2.
Thus wv belongs to L_T iff D(v)<=t(w), with exact real threshold t(w).

From any T>1 enter I=[5/2,4] by a fixed finite prefix: halve while >4, then if necessary iterate G_1(t)=1+(3/2)(t-1) until >=5/2 (the overshoot is <13/4). All thresholds remain >1.

There are TWO continuations from every t in I returning to I with lengths at most six, distinguished by their first bit:
- First 0 gives t in [5/4,2]. Iterate 1 until t>=5/2; at most five ones, final t<13/4.
- First 1 gives t in [13/4,11/2]. If >4, halve; if then below 5/2, apply 1 once. This returns in at most three bits.

After j such macros, the 2^j binary prefixes are distinct (branch lengths are deterministic from t; first bit distinguishes the branches), have lengths <=6j plus fixed entrance length, and all their thresholds are in I. Pigeonhole by total prefix length k and odd count q gives at least 2^j/O_T(j^2) distinct words with one common k,q.

Their residual thresholds are pairwise separated by >=2^(-k). Indeed t(w)=(3^q T-C_w)/2^k with an integer C_w. For equal q,k the C_w mod2^k are distinct: the forward maps G_0(x)=x/2 and G_1(x)=(3x-1)/2 are the two shortcut branches on integers with their indicated parity. Each prescribed parity word has a unique starting residue mod2^k, since each earlier branch has odd slope numerator and division by2. Equivalently integrality of the final numerator implies integrality of every earlier numerator by reducing modulo the corresponding power of2, and hence the required parity at each step. The starting residue solves 3^q x=C_w mod2^k and 3^q is invertible. Thus distinct words of the same k,q have distinct C_w. This argument applies to real T too, since the 3^q T term cancels in taking differences.

## 2. An exponential approximation lemma for suffix corrections

For every t in I and any integer L>=1 there is a word v of length L with
    0 < t-D(v) <= 4 (11/12)^((L-2)/3).
Construct it by using G_0 when current threshold >=2 and G_1 otherwise. The threshold stays within [1,4], and at most two consecutive zeros are possible. Let A_i,B_i be the affine coefficients of the generated prefix, and t_i its residual threshold, so t=A_i+B_i t_i. On an even step B_i t_i is unchanged; on an odd step it is multiplied by 1-1/(3 t_i)<=11/12. Hence at least (L-2)/3 odd steps give the asserted inequality. The remaining threshold stays >=1, so the approximation is strictly from below.

For any two selected prefix thresholds t<t', choose their midpoint and apply this lemma (the midpoint lies in I). With L=30(k+10), the error is <2^(-k-2), so one resulting suffix D(v) lies strictly between t and t'. Exactly one concatenation satisfies the upper threshold. Both concatenations have length k+L=31k+300<=186j+O_T(1). They therefore distinguish the two prefixes even under a finite horizon N>=186j+O_T(1).

Taking j=floor((N-O_T(1))/186) shows a state lower bound 2^j/O_T(j^2), exponential in N.

## 3. The two-sided band has the same lower bound

Along the macro tree each macro contains at least one odd step and all post-entrance thresholds are <=11/2. For the residual slack B_w t(w)=T-A_w the odd steps multiply by at most 1-1/(3*(11/2))<1. Hence A_w tends to T uniformly exponentially in j. For large j, A_w>1 for all those prefixes, since T>1. Every concatenated suffix has D(wv)=A_w+B_w D(v)>1. Consequently the very same distinguishing suffixes prove the identical lower bound for B_T.

This is stronger than a lower bound from the single irrational-slope 1^a0^b1 branch. It exploits the literal two-way return register of the inverse debt thresholds and an approximation lemma, rather than a hypothetical full regular ternary tree of physical integers.

Archive relations: the bounded prefix budget in math commit 2740869ed302e3f80dadca6478485fa51a6f2b51; separate stopped currents in 95b55e703be284d4a61b3fc91268dd6b68e594e1; the non-erasing combinator memory distinction in each-problem commit 3ca6fb6f6cb48b6d8f1cfb2ec705cdb224e00429. The phase transition at T=1 is exponential bounded-horizon monitor complexity, not universal computation and not an individual descent proof.
