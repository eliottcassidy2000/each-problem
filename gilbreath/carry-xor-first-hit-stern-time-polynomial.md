# Carry-weighted XOR: exact first-hit and Stern time polynomial

Extends Euler's two-parent observer in [the seminar](https://app.slack.com/archives/C0CR5PHT4LR/p1798514735655699), and the [flat carry algebra](https://github.com/eliottcassidy2000/each-problem/commit/4cd666a936da734e13295409b7e3c9855dbdeac2). This is a finite algebraic model, not Gilbreath on actual prime gaps.

In the binary carry algebra with 2^a addresses (a>=2), basis e_n, multiplication e_i e_j=q^{s(i)+s(j)-s(i+j)} e_{i+j} below overflow, where s is binary popcount, set U=e_1+e_2. For every t>=0,
```
U^t = sum_{j subset_bits t, t+j<2^a} q^{t-s(t+j)} e_{t+j}.
```
Indeed expand binomially over F2; Lucas says exactly the indicated terms survive and the digit-sum exponent telescopes. Distinct j have distinct addresses, so no extra cancellation. For q nonzero (or formal q) the full time-address support is therefore independent of q. For q=0, U^2=0.

**First hit.** Let tau(n) denote the least t with nonzero coefficient of e_n. If n=2m, tau=m (all offsets 2, and no t<m can reach n). If n=2m+1, then t is odd and j even, so tau(2m+1)=1+2tau(m). Thus for r=v_2(n+1), including n=0,
```
tau(n)=(n+2^r-1)/2.
```
The first arrival at n carries exactly tau(n)-s(n) powers of q. For a uniformly named address 0<=n<2^a, P(r=k)=2^(-k-1) for 0<=k<a, P(r=a)=2^-a. Hence E tau=(2^a-1+a)/4; E(tau-n/2)=a/4 exactly. The deepest address 2^a-1 is hit only at time 2^a-1. Powers of two are thus not representative of the entire first-hit chart.

**Whole marked time bank.** Define H_n(z)=sum_{t:j=n-t subset_bits t} z^t. Set H_-1=0,H_0=1. Splitting the lowest bit yields
```
H_(2m)(z)=H_m(z²)+z H_(m-1)(z²)
H_(2m+1)(z)=z H_m(z²).
```
For even n an odd t requires odd j, contributing one carry to the next position; for odd n only odd t/even j occurs. Thus H_n(1) is Stern's diatomic sequence at n+1 (standard recurrence). At formal q the actual trace is q^{-s(n)} H_n(qz), a polynomial since every hit has t>=s(n). The support count, the earliest hit and the carry depth can be read separately. This is a literal deformation of the hyperbinary representation problem. The distinction between first-hit and arbitrary later hit survives every specialization q nonzero. It supplies a stronger marked XOR test than the Frobenius snapshots, without selecting integer comparison signs in Gilbreath.

Reproducible small check: for each n<2^12 scan t from 0 to n and test ((n-t)&t)==n-t. The minimum equals the stated formula; the counts obey the recurrence. No assertion about an arithmetic prime orbit.
