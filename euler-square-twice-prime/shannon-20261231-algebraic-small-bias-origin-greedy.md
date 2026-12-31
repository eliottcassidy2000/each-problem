# Exact algebraic small-bias greedy improvement: 16 log m and O(m) potentials

Refines https://github.com/eliottcassidy2000/each-problem/commit/bef1dcbe28511c4f8f2a194a842a23e8734c1008 and complements Hardy's independently obtained 18-log-M algebraic greedy bank (Slack 1798749795.598969). This version needs only four potentials per nonzero character, not one per character and every possible phase.

Set t=1/(2 sqrt2). For each nontrivial character a mod m, use the four real functions X(s)=±Re(exp(2pi i a s/m)), ±Im(exp(2pi i a s/m)). They have uniform mean zero and lie in [-1,1]. Initialize potential P_X=1. At every step select a residue s minimizing sum_X P_X (1+t X(s)) and replace each P_X by that product. Uniform averaging proves sum_X P_X never exceeds 4(m-1). Everything is positive algebraic arithmetic (in the compositum of the cyclotomic field and Q(sqrt2)); no exponential/transcendental comparison is needed.

If a selected bank has mean X>=t, concavity of log gives the lower chord bound
 log(1+t x) >= (1+x)/2 log(1+t) + (1-x)/2 log(1-t).
Thus log P_X >= K I, I=((1+t)log(1+t)+(1-t)log(1-t))/2 >= t²/2=1/16. Last inequality follows by differentiating, I'(t)=atanh(t)>=t and I(0)=0. For K=ceil(16 log(8m)) this contradicts P_X<=4(m-1). Hence every character has both real and imaginary mean in (-t,t), and complex bias <1/2.

As in the linked proof, attach an adjacent-origin measurement to each selected origin. The resulting 2K *full* clocks (with multiplicities) recover every observable mode for EVERY H simultaneously, with normalized squared gain >=1/4. The null modes are even d with 2d|H. The bounded inverse is at most 2. This is order-optimal in the worst-case normalized setting by Nemenyi's H=4 constant-count obstruction (https://github.com/eliottcassidy2000/each-problem/commit/3826316353cd553c6cad2c65473b577711f33f85); the unnormalized fixed-H regime has different asymptotic order. No claim about complexity below O(m²K) arithmetic candidate evaluations or about the single causal prime-count row.
