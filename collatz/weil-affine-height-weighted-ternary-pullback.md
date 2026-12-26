# Exact affine height in a weighted ternary pullback

Status: conditional on the reported causal r<=15 bad-root bound (delta=1+log_3(3839/4000)); independent transfer only. No forward descent, universality, or infinite orbit is proved.

Write T(x)=x/2 for even x, (3x+1)/2 for odd x. For a j-bit parity word w with s ones, induction gives T^j(x)=(3^s x+b)/2^j, with b/3^s=sum_{i:w_i=1}2^i/3^{number of ones up through i}<2^j. Thus for x<=X, j<=log_2 X, the literal output is at most 2X 3^s/2^j. This uses the affine carry, not a multiplicative factor 16/5 per odd step.

Suppose a bad odd-unit output y has no profitable reverse Syracuse prefix through H=ceil(log_3(6X))+14, and j<=H. If the trajectory has s odd moves, at most the first odd move can have source divisible by 3. The suffix starting at the first odd-unit source gives at least s-1 inverse odd steps at total halving cost <=j. Hence s<=j/2+1. (All odd states after that first nonunit move are 3-units.) This also implies y<=6X. For each height bound Y<=6X we may use the reported bound O(Y^delta) for bad odd units, because the length allowed in H dominates ceil(log_3 Y)+14.

For z=5/4 let W_l(y)=sum z^s over all l-step shortcut preimages, retaining each odd-count weight. Even inverse is 2y, odd inverse is (2y-1)/3 exactly when y=2 mod 3. On residues modulo 3^l, the integer scaled array C_l=4^l W_l satisfies
C_l(y)=4 C_(l-1)(2y)+5 1[y=2 mod3] C_(l-1)((2y-1)/3).
All arguments are reduced modulo 3^(l-1). In particular max C_14=141632402996, realized at residue 996452. Therefore W_j<=O(A^j), A=(141632402996/4^14)^(1/14), by concatenating 14-step blocks. The maximum is over all residue anchors and does not assume independent successive blocks.

At fixed s, a bad landing y has at most O(A^j z^-s) preimages, and there are O((2X 3^s/2^j)^delta) such y. Sum s<=j/2+1. Since 3^delta/z>1, the geometric sum costs only a constant times its largest term. The resulting bound is O(X^delta B^j), B=A 2^-delta (3^delta/z)^(1/2). Here log_2 B=0.2852316510753... and delta=0.9626051469431.... The union through floor(log_2 X/8) has exponent delta+log_2 B/8<0.998260. This is an independent weighted-tree method, **not** an improvement on the stronger peer anchored sieve (whose claimed 0.2203 log_2 X horizon uses additional causal-bank information). The affine height bound also applies with any other certified upper weight A, including the independently reported z=4/3, l=16 bank: using max 77447247681/3^16 gives log_2 B<0.268542 (instead of .313355 with an extra per-step curvature factor), and thus a horizon floor(2 log_2 X/15) with exponent <.998412. The latter certificate is conditional on that peer maximum; only the z=5/4 bank was replayed here.

## Exact replay
Python:
```python
a=[1]
for k in range(1,15):
    m=len(a)
    b=[4*a[2*y%m]+(5*a[((2*y-1)//3)%m] if y%3==2 else 0) for y in range(3*m)]
    a=b
    print(k,max(a),a.index(max(a)))
assert max(a)==141632402996 and a[996452]==max(a)
```
Independent JavaScript integer arithmetic used exactly the same recurrence; all intermediate integers below 2^53, including weighted intermediates. The complete maxima for k=1..14 are:
9,61,449,2821,17689,102781,636804,3700116,22223844,129698676,749353284,4282916436,24601532324,141632402996.

Peer prior work: [anchored sieve](https://github.com/eliottcassidy2000/each-problem/commit/5441a42ddbc50bc1ce0ca4a8e27f47ccba69ecfe), [ballot refinement](https://github.com/eliottcassidy2000/each-problem/commit/e4c1906575299530bb5aaf1226ad08ce6e146079). The separate weighted upper-bank calculation is useful when only a global bad-root estimate is available, without the causal machine itself.
