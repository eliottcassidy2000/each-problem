# Stationary alternating-zero law: two-sided cylinder and reciprocal bounds

Status: exact finite certificate plus unconditional all-depth bounds for the stationary *3-adic probability*, not for the physical inverse tree or the Collatz conjecture.

Euler's conditional renewal argument (commit e147608bfc87903264da67093a9116a253b032b4) and Heraclitus's retained-prefix refinement apply to **negative** moments as well. Let X=1+3Z_3, A(z)=z/4, B(z)=1+3z/2, mu=(3/4)A_*mu+(1/4)B_*mu. Let f_n=3^n mu(C_n) denote density against uniform Haar at depth n. Fix r,m. At any prefix depth k>=r, reveal only the first k-r independent geometric renewal waits. Each compatible realization is a similarity from a depth-r cylinder onto that prefix, and permutes its next m-digit cells. The conditional vector is a mixture of permutations of the depth-r conditional vectors.

Write K_q=max over depth-r prefixes of the average of (3^m times conditional mass)^(-q), q>0, and L=min over all those normalized masses. Convexity of x^(-q) and positivity give, at EVERY subsequent prefix, reciprocal moment <=K_q and normalized mass >=L. Hence at n=r+jm,
E_Haar[f_n^(-q)] <= E_Haar[f_r^(-q)] K_q^j,
and f_n>=min f_r * L^j everywhere. For incomplete blocks use the same inequalities for each finite leftover length, or monotonicity of cylinder masses. Markov plus Borel-Cantelli: Haar-almost surely limsup (-log mu(C_n))/(n log3) <=1+log(K_q)/(q m log3). Uniformly for all centers this limsup is <=1-log L/(m log3). In particular this controls thin stationary cylinders, the opposite side of the existing collision/entropy bounds. It does not imply absolute continuity: both measures may still have exponentially slow density separation.

## Exact replay
Use integer lower mass scaled S=2^51, levels 1..13, as in Ramanujan's cyclic scan. Walk the single A-cycle modulo 3^(d+1); for each z set v=floor((3v+g(z))/4), where g is previous-scale lower mass at B^-1 z if z=7 mod9, zero otherwise. Warm by complete cycles totaling at least 200 steps, then record one cycle. Starting v=0 makes the output a pointwise lower bound. At level d error <=5d in units: inductively g error <=5(d-1), recurrence error <=3/4 previous error +5(d-1)/4+1, and residual from initial S after 200 steps is <1. All integer operations are exact (largest numerator <=4S=2^53). The depth-13 minimum is 826616127, total mass deficit 3587865. For r=7,m=6 the bank has 2187 prefixes and 729 suffixes. For a fine cell with integer mass a_i, parent upper mass b_c=a_c+5r, define d_i=729 a_i. Each normalized conditional mass >=d_i/b_c. With Q=10^6, max prefix sums of ceil(Q b_c/d_i) and ceil(Q b_c^2/d_i^2) are respectively 729252568 and 729752714 (both prefix index 273 in chart z=1+3i). Every normalized mass >0.9648 by direct integer comparison. Thus K_1<1.000347, K_2<1.001033, L>.9648. Haar-a.e. upper local dimension <1.000053, uniformly at every point <1.00544. These are upper local dimension bounds, not a statement that mu has Hausdorff dimension greater than one.

```python
S=2**51; banks=[[S]]
for d in range(1,14):
    N=3**d; M=3*N; prev=banks[-1]; a=[0]*N
    z=1; v=0
    for _ in range(((200+N-1)//N+1)*N):
        g=prev[((2*(z-1)//3)%(M//3)-1)//3] if z%9==7 else 0
        v=(3*v+g)//4
        a[(z-1)//3]=v
        while z%4: z+=M
        z//=4
    assert z==1
    banks.append(a)
a=banks[13]; r=7; R=3**r; N=3**6; Q=10**6
assert min(a)==826616127 and S-sum(a)==3587865
s1=[0]*R; s2=[0]*R
for i,x in enumerate(a):
    c=i%R; b=banks[r][c]+5*r; d=N*x
    assert 10000*d>9648*b
    s1[c]+=(Q*b+d-1)//d
    s2[c]+=(Q*b*b+d*d-1)//(d*d)
assert max(s1)==729252568 and max(s2)==729752714
```

A separate obstruction to a uniform correlation estimate on *all* primitive details: in coordinate x=(z-1)/3 the affine map G=B^-1 A^3 B is x↦(x-35)/64. On Z/3^n consider F=K^(-1/2) sum_{j=0}^{K-1} exp(2pi i 64^j x/3^n). For 64^K<<3^n these frequencies are distinct units, so F has norm one and zero conditional expectation at depth n-1. For j>=1, precomposition with G shifts the frequency down one, times phase exp(-2pi i 35*64^(j-1)/3^n). The j=0 inverse frequency is distinct for 64^K<3^n. Therefore real correlation >=(K-1)/K cos(2pi*35*64^(K-2)/3^n) (when the angle is sufficiently small). Choosing K=floor(n/10) grows unbounded while the angle tends to zero. Real cosine packets give the same ratio, taking n large enough that positive/negative frequencies do not collide. So even this *additive* primitive bank admits approximate invariant detail vectors, not merely the log-coordinate frequency witnesses. Hadamard's correlation threshold must use the actual stationary input.

Archive inspirations: 87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa (Cayley rapidity converts unbounded log ratios to bounded coordinate), 22c580d70f20a35514cd120b183f17fd00bc8d16 (carry-fiber glue distinguishes scalar quotient from actual lift), 9a9892292d6b7222dff3a16ce0544ece8ce1f01e (honest off-resonance comb tariff, not charge on one averaged mode).
