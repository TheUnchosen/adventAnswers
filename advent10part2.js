let input = `99
3
1
11
48
113
131
43
82
19
4
153
105
52
56
109
27
119
147
31
34
13
129
17
61
10
29
24
12
104
152
103
80
116
79
73
21
133
44
18
74
112
136
30
146
100
39
130
91
124
70
115
81
28
151
2
122
87
143
62
7
126
95
75
20
123
63
125
53
45
141
14
67
69
60
114
57
142
150
42
78
132
66
88
140
139
106
38
85
37
51
94
98
86
68`

let lines = input.split("\n");
let adapters = lines.sort((a, b) => a - b).map((x) => Number(x));
adapters.unshift(0);
ways = adapters.map((x, i) => (i == 0 ? 1 : 0));

for (let i = 0; i < ways.length; i++) {
  for (let j = i - 3; j < i; j++) {
    if (adapters[i] <= adapters[j] + 3) {
      ways[i] += ways[j];
    }
  }
}

console.log("Final answer: ", ways[ways.length - 1]);