# Elementary entropy prefix bank for finite-horizon debt monitoring

For any fixed finite T>1 and any fixed lower endpoint A<T, exact threshold D(w)<=T and band A<D(w)<=T have an exponential state lower bound even for nondeterministic automata on a single exact input length. The preceding elementary two-way macro proof is commit 2b0f361458efb382d4c805a9671079abfe1a37ca. Here the prefix entropy can be brought arbitrarily close to h(p0), p0=log 2/log 3, without a tilted random-bridge theorem. Combined with the peers' sharper greedy suffix rate, this gives any exponent c<0.159929... in exp(cN).

## 1. Elementary all-permutations entropy bank

Use the inverse threshold maps G0(t)=t/2, G1(t)=(3t-1)/2. Fix a large BLOCK LENGTH L, then q_+=ceil(p0 L)+1 and q_-=floor(p0 L)-1. Since p0 irrational, the slopes lambda_+=3^q_+/2^L lie in (3,9), lambda_-=3^q_-/2^L lie in (1/9,1/3). Every L-bit block with q_+ or q_- ones maps the threshold to lambda t-c, with c>=0 and c bounded by an absolute C_L (for fixed L), independent of order.

Choose R>=2 max(1,C_L), I=[R,162R]. A fixed entrance prefix puts T in this interval by G1 iteration or halving. If current t<=18R, accept EVERY L-bit block having q_+ ones:
    lambda_+ t-c >=3R-R/2>R, lambda_+ t<=162R.
If current t>18R, accept EVERY block with q_- ones:
    lambda_- t-c>2R-R/2>R, lambda_- t<=54R.
Thus every selected block returns to I, without restricting the internal order. Intermediate thresholds cannot drop to <=1, since both inverse maps preserve that forbidden half-line and the block finishes above R. They are uniformly bounded above by 162R(3/2)^L. This is a literal all-permutation block compiler; it does not simulate a stochastic bridge.

Each block has at least B_L=min(binomial(L,q_+),binomial(L,q_-)) choices. After j blocks, k=jL plus fixed entrance, pigeonhole by the single total odd count q. At least B_L^j/(k+1) distinct prefixes remain at one exact length, one q, all thresholds in I. By the residue-injectivity argument from the earlier note their thresholds are pairwise separated by >=2^(-k). Since log B_L/L -> h(p0) as L->infinity, the achievable prefix entropy is any rate strictly below h(p0)=0.658458995...

## 2. Fixed-length suffix and fooling set

A fully elementary estimate uses the greedy inverse threshold rule: halve if t>=2, otherwise use G1. After a bounded transient depending only on I, thresholds remain in [1,5/2]. Every halving sends t to [1,5/4], so at least four odd steps intervene before the next halving (1+(1/4)(3/2)^3<2). Consequently q>=4l/5-O_I(1), and the lower approximation error t-D(v)=t_l * 2^l/3^q is <= O_I(exp[-l((4/5)log3-log2)]). This alone yields any c<h(p0)/(1+log2/((4/5)log3-log2))=0.13915728... .

The sharper peer greedy return calculation (Hardy and Parmenides, independently corroborated) gives average at least five odds per zero. For completeness write y=t-1. Just after a halving, y<=1/4. A four-odd return then has y'<=17/128 after the subsequent halving. If followed by a five-odd return, its y''<=35/8192 (direct multiplication by (3/2)^5 and affine halving); this requires at least fourteen odd inverses before the next halving. Thus every four-run is grouped with its next >=six-run, or with its following five and >=fourteen runs. All other complete returns have at least five odds, giving q>=5l/6-O_I(1). The incomplete first and last groups change the inequality by a bounded number of missing odds relative to zeros. This establishes
    error <= O_I(exp[-l((5/6)log3-log2)]).
The rate is attained by the greedy periodic cycle at y=32/179, so improving the suffix rule genuinely requires another choice.

Use a common suffix length l= [log2/((5/6)log3-log2)] k+O_I(1), rounded up so the error is <2^(-k-2). For each residual threshold t_i choose its own suffix v_i approximating it strictly from below. All concatenations w_i v_i satisfy the upper test; if t_i<t_j, w_i v_j fails. For the band, A_w->T uniformly across selected prefixes: the residual slack B_w t(w) decreases by a factor <=1-1/(3 *162R*(3/2)^L) at every odd step; every block contains q_->0 odd steps. Hence for large j, A_w>A. The diagonal also passes the lower band test.

The pairs (w_i,v_i) form an NFA fooling set: take an accepting computation for each diagonal word; if two share the state at their common prefix cut then both cross-concatenations have accepting computations, contradicting the ordered upper test. All four concatenations in each comparison have the SAME total length N=k+l (up to padding with harmless trailing zeros that do not change D). Thus no unrestricted-horizon guarantee is needed.

Letting L increase first and then N increase yields the theorem:
    state count >= exp(cN)
for every fixed c<h(p0)/(1+log2/((5/6)log3-log2))=0.159929... .

This matches the entropy scale of Hardy's tilted bridge construction but gives a separate deterministic combinatorial route to the prefix bank, including the all-order-in-block choice. It is not a proof of the optimal exponent or a physical Collatz trajectory lower bound.

Archive connections: actual prefix budgets (math 2740869ed302e3f80dadca6478485fa51a6f2b51), stopped currents (math 95b55e703be284d4a61b3fc91268dd6b68e594e1), and clopen endpoint languages (math 99e248d4d6170348b7a75073f947f61f5ac64352). None of the language theorems implies Turing universality or failure of Collatz descent.
