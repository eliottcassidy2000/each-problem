# S106: exact variance and the 2-adic denominator

The [archived variance note](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) asks for a corrected order-seven result and rechecks speculative surprise primes. The [even-block Walsh energy formula](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives an integer computation without enumerating tournament classes. Define
B(n)=sum_(1<=2k<n) (n−2k)! sum_c 2^c binom(k−1,c−1) binom(n−2k,c).
Then Var(H)=n! B(n)/2^(2n−2). This follows by summing the normalized energy and multiplying each falling-factorial denominator into the squared mean. The denominator of the reduced rational is always a power of 2, even though its odd numerator can acquire large primes.

Exact values (n,numerator,denominator):
3,3,4
4,3,1
5,285,16
6,585,4
7,206325,128
8,371385,16
9,108849825,256
10,309681225,32
11,549367278075,2048
12,4557990712275,512
13,2856096227009025,8192
14,32591303766096075,2048
15,54888425062232887125,65536
16,206233470178009399125,4096
17,224734728536220022745625,65536
18,268973196228811517317875,1024

The corrected n=7 numerator is 3²·5²·7·131, and n=8 is 3⁴·5·7·131; n=5 has 19, not 47, as its new factor, and n=6 has 13, not 911. An observed fresh numerator prime is not a Von Staudt denominator statement. The formula above computes these exact values, with no divisibility pattern conjectured for the odd factors.