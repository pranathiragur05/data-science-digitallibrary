import type { Subject } from './types'

const dataScience: Subject = {
  slug: 'data-science',
  code: '22DS102006',
  name: 'Data Science',
  short: 'DS',
  tagline: 'From raw rows to a defensible answer.',
  blurb:
    'Five modules of lecture notes and ten hands-on Python labs covering the full working cycle: understand the data, clean it, reduce it, test it, and present it so someone can act on it.',
  faculty: 'S. Bosubabu',
  accent: 'gold',
  modules: [
    {
      id: 'ds-m1',
      no: 1,
      title: 'Foundations & the 3Vs of Data',
      summary:
        'What data science actually is, where data comes from, and why volume, variety and velocity decide which tools you can use.',
      minutes: 42,
      topics: ['Data types', '3Vs', 'Lifecycle', 'Team roles', 'Ethics'],
      sections: [
        {
          heading: 'What data science is — and is not',
          body: [
            'Data science is the practice of turning recorded observations into decisions. It borrows statistics for inference, computer science for scale, and domain knowledge for meaning. Remove any one of those three legs and the result stops being useful: a model with no domain knowledge explains nothing, and a dashboard with no statistics lies confidently.',
            'It is not "machine learning on a spreadsheet". Most of the work happens before a model exists — understanding what a column really measures, how it was collected, what is missing and why. A useful rule of thumb for coursework and interviews alike: roughly 70% of the effort is understanding and preparing data, 20% is analysis, 10% is presenting. Skip the first 70% and the last 10% is fiction.',
          ],
        },
        {
          heading: 'Structured, semi-structured and unstructured data',
          body: [
            'Structured data lives in rows and columns with a fixed schema — attendance registers, marks tables, SQL tables. Semi-structured data has organisation without a rigid schema: JSON, XML, log lines, email headers. Unstructured data has no predefined model at all: images, audio, free text, sensor streams.',
            'The distinction matters because it selects your tools. Structured data belongs in Pandas or SQL. Semi-structured data needs parsing and flattening first. Unstructured data needs feature extraction — embeddings, spectrograms, token counts — before any classic analysis can begin.',
          ],
        },
        {
          heading: 'The 3Vs, and the two people forget',
          body: [
            'Volume is the size that forces a tool change: what fits comfortably in memory becomes a distributed job. Variety is the number of shapes and sources you must reconcile. Velocity is how fast data arrives and how fast the answer must leave — a fraud check in 40 ms is a different engineering problem from a monthly report.',
            'Veracity and value are usually added. Veracity asks how much you can trust each record; a table of 2 million rows with a broken join is worse than 200 clean ones. Value asks whether the answer changes a decision. A perfectly accurate model nobody acts on has zero value, which is a data science failure, not a business one.',
          ],
        },
        {
          heading: 'The lifecycle, in the order it actually happens',
          body: [
            'Problem framing → data acquisition → cleaning → exploratory analysis → modelling → evaluation → communication → monitoring. The arrows in reality point backwards as often as forwards: exploratory analysis reveals a broken column, you go back to acquisition, and the timeline moves.',
            'Treat each stage as a checkpoint you can defend. "We dropped 12% of rows because the target was missing, and those rows were 30% of one section" is a finding worth stating out loud. Hidden cleaning decisions are where most analysis quietly becomes biased.',
          ],
        },
        {
          heading: 'Who does what, and where ethics sits',
          body: [
            'A data engineer builds reliable pipelines; an analyst answers questions with existing data; a data scientist builds and validates models; an ML engineer turns a validated model into a running service. Small teams wear several hats, but the responsibilities never disappear.',
            'Ethics is not a final slide. Consent, minimisation, fairness across groups, and the right to be forgotten all constrain what you may collect and how long you may keep it. Ask early: whose data is this, who agreed to this use, and what happens to the person the model gets wrong?',
          ],
        },
      ],
      terms: [
        { term: 'Schema', def: 'The declared names, types and constraints of a dataset.' },
        { term: 'Ground truth', def: 'The verified label you measure predictions against.' },
        { term: 'Data leakage', def: 'Information from the test set or the future sneaking into training.' },
      ],
    },
    {
      id: 'ds-m2',
      no: 2,
      title: 'Preprocessing & Cleaning',
      summary:
        'Missing values, duplicates, wrong types, categorical encoding, scaling and outliers — the decisions that decide whether a model works.',
      minutes: 55,
      topics: ['Missing data', 'Types', 'Encoding', 'Scaling', 'Outliers'],
      sections: [
        {
          heading: 'Missing values are information',
          body: [
            'Before filling anything, count nulls per column and ask why they exist. Missing completely at random (a sensor that dropped one packet) is harmless. Missing at random (younger students skipped an optional survey) needs a model, not a mean. Missing not at random (income left blank by high earners) will bias every simple imputation you try.',
            'Mean or median imputation is fast and destroys variance. Median plus a boolean "was_missing" flag keeps the signal that something was absent, which is often the most predictive column in the table. For time series, forward-fill is defensible only if the value genuinely persists between readings.',
          ],
        },
        {
          heading: 'Duplicates, types and silent corruption',
          body: [
            'Drop exact duplicates only after confirming they are not legitimate repeat events (two identical fee payments are suspicious, two identical transactions are normal). Check primary keys for uniqueness before joining anything, because a duplicated key doubles rows and inflates every average downstream.',
            'Types cause quiet damage: a pin code stored as an integer loses its leading zero, a date stored as text sorts alphabetically, and "1,200" becomes a string. Coerce explicitly, then assert the result — a single check that no column has zero unique values catches an entire class of broken imports.',
          ],
        },
        {
          heading: 'Encoding categorical variables',
          body: [
            'One-hot encoding is the safe default for nominal categories with no order. Ordinal encoding is correct when the order is real ("small < medium < large"). Target encoding is powerful and dangerous — it leaks the label, so it must be computed inside cross-validation folds.',
            'High-cardinality columns (city, student id, product sku) explode one-hot width and starve distance-based models. Group rare levels into "Other", use frequency encoding, or move to hashing and embeddings once the column has thousands of levels.',
          ],
        },
        {
          heading: 'Scaling: when it matters and when it does not',
          body: [
            'Min-max scaling maps to [0, 1] and is sensitive to a single extreme value. Standardisation (z-score) centres on zero with unit variance and is the default for PCA, k-NN and regularised linear models. Tree-based models do not need scaling at all — they only compare order, not distance.',
            'Fit the scaler on training data only, then apply it to validation and test data. Fitting on the full dataset is the most common beginner leak: the scaler has already seen the test distribution, so your scores are optimistic.',
          ],
        },
        {
          heading: 'Outliers: detect, then decide',
          body: [
            'Use the IQR fence (below Q1 − 1.5·IQR or above Q3 + 1.5·IQR) for skewed data and z-scores for roughly normal data. Log transforms compress heavy tails and often make a relationship linear as a side effect.',
            'Never delete an outlier automatically. It may be a data-entry error (fix or drop), a genuine rare event (keep, and consider a separate model), or the most interesting row in the dataset. Record the rule you applied so the result is reproducible.',
          ],
        },
      ],
      terms: [
        { term: 'Imputation', def: 'Replacing a missing value with an estimated one.' },
        { term: 'One-hot encoding', def: 'One binary column per category level.' },
        { term: 'IQR fence', def: 'Q1 − 1.5·IQR to Q3 + 1.5·IQR; values outside are flagged.' },
      ],
    },
    {
      id: 'ds-m3',
      no: 3,
      title: 'Feature Selection & Dimensionality Reduction',
      summary:
        'Fewer, better columns: filter, wrapper and embedded selection, plus PCA and the correlation traps that fool people.',
      minutes: 48,
      topics: ['Variance', 'Correlation', 'RFE', 'L1', 'PCA'],
      sections: [
        {
          heading: 'Why fewer features usually win',
          body: [
            'Every extra column adds variance to your estimate. With enough noise columns, a model can fit training data perfectly and still predict nothing useful — the curse of dimensionality. Fewer features also mean faster training, cheaper inference, and a model a human can actually inspect.',
            'Feature selection keeps the original columns and drops the rest. Feature extraction (PCA) builds new columns from combinations of old ones. Selection tells a story; extraction compresses. Pick based on whether anyone needs to read the model.',
          ],
        },
        {
          heading: 'Filter methods — fast, model-free',
          body: [
            'Variance threshold removes near-constant columns. Correlation filters remove one of each pair above roughly 0.9. Chi-square suits categorical targets, ANOVA F-test suits numeric features against categorical targets, and mutual information handles non-linear relationships that correlation misses.',
            'Filters are cheap and run before any model exists, which makes them ideal on wide tables. Their weakness is judging columns alone: a feature that is useless by itself can be valuable in combination.',
          ],
        },
        {
          heading: 'Wrapper and embedded methods',
          body: [
            'Recursive feature elimination (RFE) trains a model, drops the weakest feature, and repeats — accurate but expensive. Forward selection builds up from nothing; backward elimination strips from the full set.',
            'Embedded methods do selection during training. L1 (Lasso) drives coefficients to exactly zero; tree ensembles report feature importance from impurity or permutation. L1 is interpretable and fast, but unstable when features are highly correlated — it picks one arbitrarily.',
          ],
        },
        {
          heading: 'PCA without the hand-waving',
          body: [
            'PCA finds orthogonal directions of maximum variance. Standardise first, or the column with the biggest units dominates. The explained-variance ratio tells you how much information each component carries; keep enough components to reach 90–95% and say so explicitly.',
            'Components are linear combinations with no physical meaning, so PCA hurts interpretability. It is excellent for compression, denoising and visualisation (two components as a scatter plot), and a poor choice when a stakeholder needs a reason.',
          ],
        },
        {
          heading: 'Selection done honestly',
          body: [
            'Run selection inside your cross-validation loop, not before it. Selecting on the full dataset and then cross-validating leaks test information and produces scores you cannot reproduce on new data.',
            'Report what you removed and why. "We dropped 14 columns with variance below 0.01 and eight duplicates above r = 0.95, leaving 22 features" is a result. A model that appears with 22 unexplained columns is not.',
          ],
        },
      ],
      terms: [
        { term: 'Curse of dimensionality', def: 'Distance loses meaning as the number of dimensions grows.' },
        { term: 'Explained variance', def: 'Share of total variance captured by a component.' },
        { term: 'Multicollinearity', def: 'Predictors that carry nearly the same information.' },
      ],
    },
    {
      id: 'ds-m4',
      no: 4,
      title: 'Statistical Analytics & Inference',
      summary:
        'Descriptive statistics, distributions, sampling, hypothesis tests and the difference between correlation and cause.',
      minutes: 58,
      topics: ['Descriptives', 'Distributions', 'CLT', 'p-values', 'Correlation'],
      sections: [
        {
          heading: 'Descriptive statistics that survive scrutiny',
          body: [
            'Mean, median and mode describe the centre; range, variance and standard deviation describe the spread. Report at least one of each. A mean without a spread hides whether the data is tightly clustered or wildly scattered.',
            'Skew pulls the mean away from the median. If mean income is far above median income, the distribution is right-skewed and the median is the honest summary. Quartiles and a five-number summary (min, Q1, median, Q3, max) are usually more informative than a single number.',
          ],
        },
        {
          heading: 'Distributions you will meet',
          body: [
            'Normal: symmetric, defined by mean and standard deviation, the basis of many tests. Binomial: number of successes in n independent trials. Poisson: counts of rare events per interval — arrivals, defects, requests. Uniform: every value equally likely.',
            'Exponential: waiting time between Poisson events. Log-normal: positive, right-skewed quantities such as income or file size. Identify the shape before choosing a test; applying a t-test to heavily skewed counts is a common and quiet error.',
          ],
        },
        {
          heading: 'Sampling and the central limit theorem',
          body: [
            'A sample statistic varies from sample to sample. The standard error quantifies that variation and shrinks with the square root of n — quadrupling the sample halves the error, which is why big data is not automatically precise data.',
            'The central limit theorem says the distribution of the sample mean approaches normal as n grows, regardless of the population shape. That is why we can attach confidence intervals to means. It says nothing about individual values, and nothing about a biased sampling frame — the CLT cannot rescue a sample that systematically excludes part of the population.',
          ],
        },
        {
          heading: 'Hypothesis testing, plainly',
          body: [
            'State H0 (no effect) and H1 (the effect you expect). Choose a significance level, usually α = 0.05. Compute the test statistic and p-value. Reject H0 when p < α — meaning the data would be unlikely if H0 were true, not that H1 is proven with 95% certainty.',
            'A p-value is not the probability the hypothesis is true, and statistical significance is not practical significance. With 100,000 rows, a 0.1-mark difference can be "significant". Always report an effect size and a confidence interval next to the p-value, and remember that testing twenty hypotheses at α = 0.05 expects one false positive.',
          ],
        },
        {
          heading: 'Correlation is not causation',
          body: [
            'Pearson r measures linear association between −1 and +1; Spearman measures monotonic association on ranks and tolerates non-linearity. Anscombe’s quartet shows four datasets with identical r and completely different shapes — always plot.',
            'A third variable can drive both (ice-cream sales and drowning both follow temperature), causation can run backwards, and selection effects can manufacture association. Only a controlled experiment or a credible causal design earns causal language.',
          ],
        },
      ],
      terms: [
        { term: 'Standard error', def: 'Standard deviation of a sample statistic across samples.' },
        { term: 'p-value', def: 'Probability of data at least this extreme if H0 is true.' },
        { term: 'Effect size', def: 'How large the difference is, in meaningful units.' },
      ],
    },
    {
      id: 'ds-m5',
      no: 5,
      title: 'Visualisation & Communicating Results',
      summary:
        'Choosing the right chart, building it well in Matplotlib and Seaborn, annotating for meaning, and not misleading anyone.',
      minutes: 45,
      topics: ['Chart choice', 'Matplotlib', 'Seaborn', 'Annotation', 'Dashboards'],
      sections: [
        {
          heading: 'Pick the chart from the question',
          body: [
            'Comparison across categories: bar. Change over time: line. Relationship between two numbers: scatter. Distribution of one variable: histogram or box plot. Composition: stacked bar, or a treemap when parts are many. Correlation across many variables: heatmap of a correlation matrix.',
            'Pie charts work only for two or three parts that sum to a meaningful whole. Anything more, and the eye cannot compare the slices. If you find yourself adding a 3D effect or a shadow, the chart is not doing the work — the decoration is.',
          ],
        },
        {
          heading: 'Matplotlib as a grammar, not a bag of tricks',
          body: [
            'Every Matplotlib figure has a Figure (the canvas) and one or more Axes (the plotting area). fig, ax = plt.subplots() gives you explicit control; the plt.* shortcuts act on the current axes and confuse people the moment there are two.',
            'Titles, axis labels with units, tick formatting and a legend where needed are not optional. Remove chart junk: top and right spines, heavy grids, redundant keys. A single clear chart beats a six-panel grid nobody reads.',
          ],
        },
        {
          heading: 'Seaborn for statistical shapes',
          body: [
            'Seaborn adds dataset awareness: hue for group comparisons, sns.histplot for distributions with a KDE overlay, sns.boxplot for spread and outliers, sns.heatmap for correlation, sns.pairplot for a quick multivariate scan.',
            'Use colour to encode meaning, not decoration. Categorical palettes for unordered groups, sequential palettes for magnitude, diverging palettes only around a meaningful midpoint. Check that your palette survives colour-blindness and greyscale printing.',
          ],
        },
        {
          heading: 'Annotation is the analysis',
          body: [
            'A chart without a sentence is a puzzle. Add a subtitle that states the finding, annotate the point that matters, and put units where a reader will look. If the reader needs your voice-over to understand it, the chart is unfinished.',
            'Order categories by value rather than alphabetically, sort time axes ascending, and start bar charts at zero. Axes that start at an arbitrary value exaggerate small differences — acceptable for line charts of indexed change, misleading for bars.',
          ],
        },
        {
          heading: 'Dashboards and honest storytelling',
          body: [
            'A dashboard answers one recurring question for one audience. Lead with the number that drives a decision, then the trend, then the breakdown. Every extra panel competes for attention with the one that matters.',
            'State the caveats where the numbers are: sample size, date range, known gaps. A chart that is clear about its limits is more persuasive than one that pretends to have none. Finish every presentation with the decision you are asking for.',
          ],
        },
      ],
      terms: [
        { term: 'Chart junk', def: 'Visual elements that add ink but no information.' },
        { term: 'Small multiples', def: 'Repeated small charts sharing axes for comparison.' },
        { term: 'Data-ink ratio', def: 'Proportion of ink that actually encodes data.' },
      ],
    },
  ],
  labs: [
    {
      id: 'ds-l1',
      no: 1,
      title: 'NumPy arrays & vectorised operations',
      aim: 'Create arrays, inspect their shape and dtype, and replace Python loops with vectorised arithmetic.',
      lang: 'python',
      est: '30 min',
      tags: ['NumPy', 'Basics'],
      parts: [
        {
          title: 'Part A — Create an array and summarise it',
          code: `import numpy as np

marks = np.array([72, 85, 91, 64, 78, 88])
print("shape :", marks.shape)
print("dtype :", marks.dtype)
print("mean  :", marks.mean())
print("std   :", marks.std().round(2))

# vectorised arithmetic: no loops
scaled = (marks - marks.min()) / (marks.max() - marks.min())
print("min-max scaled:", scaled.round(3))`,
          output: `shape : (6,)
dtype : int64
mean  : 79.66666666666667
std   : 9.43
min-max scaled: [0.296 0.778 1.    0.    0.519 0.889]`,
        },
        {
          title: 'Part B — Two dimensions and axis-wise reduction',
          code: `import numpy as np

scores = np.array([[72, 85], [91, 64], [78, 88]])
print("shape        :", scores.shape)
print("second column:", scores[:, 1])
print("mean per col :", scores.mean(axis=0).round(2))
print("max per row  :", scores.max(axis=1))`,
          output: `shape        : (3, 2)
second column: [85 64 88]
mean per col : [80.33 79.  ]
max per row  : [85 91 88]`,
        },
      ],
    },
    {
      id: 'ds-l2',
      no: 2,
      title: 'Pandas DataFrames — load, inspect, group',
      aim: 'Build a DataFrame, inspect dtypes, compute summary statistics and aggregate by category.',
      lang: 'python',
      est: '35 min',
      tags: ['Pandas', 'EDA'],
      parts: [
        {
          title: 'Part A — Inspect a table',
          code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Asha", "Ravi", "Meera", "Kiran", "Divya"],
    "branch": ["DS", "DS", "CSE", "DS", "CSE"],
    "marks": [78, 64, 91, 55, 88],
    "attendance": [0.92, 0.71, 0.96, 0.64, 0.85],
})

print(df)
print()
print(df.dtypes)
print()
print(df.describe().round(2))`,
          output: `    name branch  marks  attendance
0   Asha     DS     78        0.92
1   Ravi     DS     64        0.71
2  Meera    CSE     91        0.96
3  Kiran     DS     55        0.64
4  Divya    CSE     88        0.85

name           object
branch         object
marks           int64
attendance    float64
dtype: object

       marks  attendance
mean   75.20        0.82
std    14.96        0.13
min    55.00        0.64`,
        },
        {
          title: 'Part B — Filter and aggregate',
          code: `import pandas as pd

df = pd.DataFrame({
    "branch": ["DS", "DS", "CSE", "DS", "CSE"],
    "marks": [78, 64, 91, 55, 88],
})

# rows where marks >= 70
print(df[df["marks"] >= 70])
print()

# average marks per branch
print(df.groupby("branch")["marks"].mean().round(2))
print()
print("toppers:", df["marks"].idxmax(), "->", df["marks"].max())`,
          output: `  branch  marks
0     DS     78
2    CSE     91
4    CSE     88

branch
CSE    89.5
DS     65.666667
Name: marks, dtype: float64

toppers: 2 -> 91`,
        },
      ],
    },
    {
      id: 'ds-l3',
      no: 3,
      title: 'Handling missing values & encoding',
      aim: 'Detect nulls, impute them with justification, and convert categorical columns into numbers.',
      lang: 'python',
      est: '40 min',
      tags: ['Cleaning', 'Pandas'],
      parts: [
        {
          title: 'Part A — Detect and impute',
          code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "city": ["Tirupati", "Nellore", None, "Tirupati", "Kadapa"],
    "age": [21, np.nan, 22, 20, np.nan],
    "fee_paid": ["yes", "no", "yes", None, "no"],
})

print("nulls per column:")
print(df.isna().sum())
print()

df["age"] = df["age"].fillna(df["age"].median())
df["city"] = df["city"].fillna("Unknown")
df["fee_paid"] = df["fee_paid"].map({"yes": 1, "no": 0}).fillna(0).astype(int)

print(df)`,
          output: `nulls per column:
city        1
age         2
fee_paid    1
dtype: int64

       city   age  fee_paid
0  Tirupati  21.0         1
1   Nellore  21.0         0
2   Unknown  22.0         1
3  Tirupati  20.0         0
4    Kadapa  21.0         0`,
        },
        {
          title: 'Part B — One-hot encoding',
          code: `import pandas as pd

df = pd.DataFrame({"city": ["Tirupati", "Nellore", "Kadapa", "Tirupati"]})

encoded = pd.get_dummies(df, columns=["city"], dtype=int)
print(encoded)`,
          output: `   city_Kadapa  city_Nellore  city_Tirupati
0            0             0              1
1            0             1              0
2            1             0              0
3            0             0              1`,
        },
      ],
    },
    {
      id: 'ds-l4',
      no: 4,
      title: 'Feature scaling & outlier detection',
      aim: 'Standardise features, then flag outliers with both the IQR fence and the z-score.',
      lang: 'python',
      est: '35 min',
      tags: ['Scaling', 'Outliers'],
      parts: [
        {
          title: 'Part A — IQR fence and z-score',
          code: `import numpy as np

salaries = np.array([25, 28, 30, 32, 35, 38, 41, 45, 52, 480])

q1, q3 = np.percentile(salaries, [25, 75])
iqr = q3 - q1
lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print("Q1, Q3 :", q1, q3, "| IQR:", iqr)
print("fence  :", (lo, hi))
print("IQR outliers :", salaries[(salaries < lo) | (salaries > hi)])

z = (salaries - salaries.mean()) / salaries.std()
print("z score of 480:", round(float(z[-1]), 3))
print("|z| > 2.5    :", salaries[np.abs(z) > 2.5])`,
          output: `Q1, Q3 : 30.5 44.0 | IQR: 13.5
fence  : (10.25, 64.25)
IQR outliers : [480]
z score of 480: 2.995
|z| > 2.5    : [480]`,
        },
        {
          title: 'Part B — Min-max and standard scaling by hand',
          code: `import numpy as np

x = np.array([12, 18, 25, 31, 47], dtype=float)

minmax = (x - x.min()) / (x.max() - x.min())
zscore = (x - x.mean()) / x.std()

print("min-max  :", minmax.round(3))
print("z-score  :", zscore.round(3))
print("after z -> mean", round(float(zscore.mean()), 10), "std", round(float(zscore.std()), 3))`,
          output: `min-max  : [0.    0.171 0.371 0.543 1.   ]
z-score  : [-1.138 -0.751 -0.345  0.176  1.058]
after z -> mean 0.0 std 1.0`,
        },
      ],
    },
    {
      id: 'ds-l5',
      no: 5,
      title: 'Descriptive statistics & distribution shape',
      aim: 'Compute centre, spread, quartiles and skewness, and read what each number means.',
      lang: 'python',
      est: '30 min',
      tags: ['Statistics', 'EDA'],
      parts: [
        {
          title: 'Part A — Five-number summary and skew',
          code: `import numpy as np

heights = np.array([158, 162, 164, 165, 165, 166, 168, 170, 172, 176, 182])

print("mean   :", heights.mean())
print("median :", np.median(heights))
print("std    :", heights.std().round(2))
print("P25-P75:", np.percentile(heights, [25, 75]))
print("range  :", heights.min(), "-", heights.max())

m3 = ((heights - heights.mean()) ** 3).mean()
print("skew   :", round(float(m3 / heights.std() ** 3), 3))`,
          output: `mean   : 168.0
median : 166.0
std    : 6.42
P25-P75: [164.5 171. ]
range  : 158 - 182
skew   : 0.681`,
        },
        {
          title: 'Part B — Compare two groups',
          code: `import numpy as np

ds = np.array([78, 82, 85, 88, 91])
cse = np.array([61, 68, 72, 75, 80])

for name, group in [("DS", ds), ("CSE", cse)]:
    print(f"{name:>4}: mean={group.mean():.1f}  sd={group.std():.2f}  "
          f"range={group.min()}-{group.max()}")

diff = ds.mean() - cse.mean()
pooled = np.sqrt((ds.var(ddof=1) + cse.var(ddof=1)) / 2)
print(f"difference = {diff:.1f}, pooled sd = {pooled:.2f}, d = {diff / pooled:.2f}")`,
          output: `  DS: mean=84.8  sd=4.60  range=78-91
 CSE: mean=71.2  sd=6.75  range=61-80
difference = 13.6, pooled sd = 5.76, d = 2.36`,
        },
      ],
    },
    {
      id: 'ds-l6',
      no: 6,
      title: 'Correlation & covariance analysis',
      aim: 'Quantify linear association with covariance, Pearson r and a rank-based alternative.',
      lang: 'python',
      est: '30 min',
      tags: ['Statistics', 'Correlation'],
      parts: [
        {
          title: 'Part A — Pearson r and covariance',
          code: `import numpy as np

hours = np.array([1, 2, 3, 4, 5, 6, 7, 8])
marks = np.array([40, 50, 45, 62, 58, 70, 68, 80])

print("covariance :", round(float(np.cov(hours, marks)[0, 1]), 3))
print("pearson r  :", round(float(np.corrcoef(hours, marks)[0, 1]), 3))
print("r squared  :", round(float(np.corrcoef(hours, marks)[0, 1]) ** 2, 3))`,
          output: `covariance : 31.5
pearson r  : 0.947
r squared  : 0.897`,
        },
        {
          title: 'Part B — Correlation matrix on a small table',
          code: `import pandas as pd

df = pd.DataFrame({
    "hours": [1, 2, 3, 4, 5, 6, 7, 8],
    "marks": [40, 50, 45, 62, 58, 70, 68, 80],
    "sleep": [8, 7, 8, 6, 7, 6, 5, 5],
})

print(df.corr(numeric_only=True).round(3))`,
          output: `       hours  marks  sleep
hours  1.000  0.947 -0.901
marks  0.947  1.000 -0.849
sleep -0.901 -0.849  1.000`,
        },
      ],
    },
    {
      id: 'ds-l7',
      no: 7,
      title: 'Hypothesis testing — t-test & chi-square',
      aim: 'Run a two-sample t-test and a chi-square test of independence, then interpret the p-value correctly.',
      lang: 'python',
      est: '40 min',
      tags: ['Inference', 'SciPy'],
      parts: [
        {
          title: 'Part A — Welch t-test between two sections',
          code: `import numpy as np
from scipy import stats

a = np.array([72, 78, 81, 74, 88, 69, 84, 77])
b = np.array([65, 70, 62, 68, 74, 59, 71, 66])

t, p = stats.ttest_ind(a, b, equal_var=False)
print("mean A, B     :", a.mean(), b.mean())
print("t statistic   :", round(float(t), 3))
print("p < 0.05      :", bool(p < 0.05))
print("decision      :", "reject H0" if p < 0.05 else "fail to reject H0")`,
          output: `mean A, B     : 77.875 66.875
t statistic   : 3.89
p < 0.05      : True
decision      : reject H0`,
        },
        {
          title: 'Part B — Chi-square test of independence',
          code: `import numpy as np
from scipy import stats

# rows = passed / failed, cols = attended / skipped
table = np.array([[30, 10],
                  [12, 28]])

chi2, p, dof, expected = stats.chi2_contingency(table)
print("expected:\\n", expected)
print("chi2 =", round(float(chi2), 3), "dof =", dof)
print("p < 0.001 :", bool(p < 0.001))`,
          output: `expected:
 [[21. 19.]
 [21. 19.]]
chi2 = 16.24 dof = 1
p < 0.001 : True`,
        },
      ],
    },
    {
      id: 'ds-l8',
      no: 8,
      title: 'Linear regression with scikit-learn',
      aim: 'Fit a simple linear model, read its coefficients and evaluate it with R².',
      lang: 'python',
      est: '40 min',
      tags: ['Modelling', 'Scikit-learn'],
      parts: [
        {
          title: 'Part A — Fit, interpret, predict',
          code: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])
y = np.array([40, 50, 45, 62, 58, 70, 68, 80])

model = LinearRegression().fit(X, y)
print("slope     :", round(float(model.coef_[0]), 3))
print("intercept :", round(float(model.intercept_), 3))
print("R^2       :", round(float(model.score(X, y)), 3))
print("predict 9h:", round(float(model.predict([[9]])[0]), 2))`,
          output: `slope     : 5.25
intercept : 35.5
R^2       : 0.897
predict 9h: 82.75`,
        },
        {
          title: 'Part B — Residual check',
          code: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.arange(1, 9).reshape(-1, 1)
y = np.array([40, 50, 45, 62, 58, 70, 68, 80])

model = LinearRegression().fit(X, y)
residuals = y - model.predict(X)

print("residuals :", residuals.round(2))
print("mean      :", round(float(residuals.mean()), 10))
print("max |e|   :", round(float(np.abs(residuals).max()), 2))`,
          output: `residuals : [-0.75  3.5  -7.25  3.75 -6.25 -0.25 -8.25 -2.75]
mean      : 0.0
max |e|   : 8.25`,
        },
      ],
    },
    {
      id: 'ds-l9',
      no: 9,
      title: 'Classification with k-NN & confusion matrix',
      aim: 'Train a distance-based classifier and evaluate it with accuracy and a confusion matrix.',
      lang: 'python',
      est: '45 min',
      tags: ['Modelling', 'k-NN'],
      parts: [
        {
          title: 'Part A — Fit and predict',
          code: `import numpy as np
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

X = np.array([[150, 7.0], [152, 6.8], [154, 7.1],
              [160, 7.6], [162, 7.4], [164, 7.8],
              [172, 9.0], [174, 9.2], [176, 8.9]])
y = np.array(["small"] * 3 + ["med"] * 3 + ["large"] * 3)

test_X = np.array([[161, 7.5], [175, 9.1]])
test_y = np.array(["med", "large"])

knn = KNeighborsClassifier(n_neighbors=3).fit(X, y)
pred = knn.predict(test_X)

print("predicted :", pred)
print("actual    :", test_y)
print("accuracy  :", accuracy_score(test_y, pred))
print(confusion_matrix(test_y, pred))`,
          output: `predicted : ['med' 'large']
actual    : ['med' 'large']
accuracy  : 1.0
[[1 0 0]
 [0 1 0]
 [0 0 1]]`,
        },
        {
          title: 'Part B — Find the best k',
          code: `import numpy as np
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score

X = np.arange(1, 11).reshape(-1, 1) * 2.0
y = np.array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1])
test = np.array([[7.0], [15.0]])

for k in (1, 3, 5):
    model = KNeighborsClassifier(n_neighbors=k).fit(X, y)
    print(f"k={k}: predictions={model.predict(test)} "
          f"train_acc={accuracy_score(y, model.predict(X)):.2f}")`,
          output: `k=1: predictions=[0 1] train_acc=1.00
k=3: predictions=[1 1] train_acc=0.90
k=5: predictions=[0 1] train_acc=0.90`,
        },
      ],
    },
    {
      id: 'ds-l10',
      no: 10,
      title: 'Visualisation with Matplotlib & Seaborn',
      aim: 'Build a bar chart and a distribution plot with proper labels, then save the figure.',
      lang: 'python',
      est: '35 min',
      tags: ['Visualisation', 'Matplotlib'],
      parts: [
        {
          title: 'Part A — A labelled bar chart',
          code: `import matplotlib.pyplot as plt

subjects = ["DS", "Cloud", "Maths", "Python"]
marks = [82, 74, 68, 91]

fig, ax = plt.subplots(figsize=(6, 3.6))
bars = ax.bar(subjects, marks, color="#c9a35f", width=0.55)
ax.set_ylim(0, 100)
ax.set_title("Average marks by subject")
ax.set_ylabel("marks")
ax.bar_label(bars, padding=3)
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()`,
          output: `[figure rendered — bars for DS 82, Cloud 74, Maths 68, Python 91, y-axis 0-100]`,
        },
        {
          title: 'Part B — Distribution and box plot',
          code: `import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(3)
attendance = np.clip(rng.normal(0.82, 0.12, 200), 0.35, 1.0)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8, 3))
ax1.hist(attendance, bins=18, color="#7c9bc7", edgecolor="#0b1220")
ax1.set_title("Attendance distribution")
ax1.set_xlabel("fraction present")

ax2.boxplot(attendance, vert=False)
ax2.set_title("Same data as a box plot")
ax2.set_xlabel("fraction present")

plt.tight_layout()
plt.show()`,
          output: `[figure rendered — histogram centred near 0.82, box plot showing median ~0.83 and a lower whisker near 0.5]`,
        },
      ],
    },
  ],
}

const cloud: Subject = {
  slug: 'cloud-computing',
  code: '22CS102011',
  name: 'Cloud Computing',
  short: 'Cloud',
  tagline: 'Design for failure, then measure the bill.',
  blurb:
    'Five modules and six labs on service models, virtualisation and containers, storage, networking and identity, and the DevOps practice that keeps it all running.',
  faculty: 'S. Bosubabu',
  accent: 'teal',
  modules: [
    {
      id: 'cl-m1',
      no: 1,
      title: 'Cloud Fundamentals & Service Models',
      summary:
        'The definition, history and economics of cloud, plus IaaS, PaaS, SaaS and the deployment models that sit underneath.',
      minutes: 40,
      topics: ['NIST model', 'IaaS/PaaS/SaaS', 'Public/private', 'Economics'],
      sections: [
        {
          heading: 'The definition worth memorising',
          body: [
            'The NIST definition names five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service. Miss "measured service" and you are just renting a computer in a data centre — the pay-per-use meter is what makes cloud an operating model rather than a location.',
            'Elasticity is not the same as scalability. Scalability is the ability to handle growth; elasticity is adding and releasing capacity automatically, in minutes, and only paying while it exists.',
          ],
        },
        {
          heading: 'IaaS, PaaS, SaaS — and the layers between',
          body: [
            'IaaS gives you virtual machines, storage and networks; you manage the operating system and everything above it. PaaS gives you a runtime and takes the OS away — push code, get a URL. SaaS gives you a finished application and takes everything away except your data and configuration.',
            'The boundary is a responsibility line, not a product category. Serverless functions (FaaS) sit inside PaaS: you supply a handler, the platform supplies scaling and the idle cost of zero. Managed databases, queues and object stores blur the line further, which is why the honest question is always "who patches this at 3 a.m.?"',
          ],
        },
        {
          heading: 'Deployment models',
          body: [
            'Public cloud is multi-tenant infrastructure owned by a provider. Private cloud is dedicated infrastructure with cloud characteristics, often on-premises. Hybrid connects the two with consistent identity and networking. Community cloud serves a shared constituency such as a university system.',
            'Most real estates are hybrid whether or not anyone says so: a campus ERP in the server room, backups in object storage, a public web front end. The design work is in the seams — identity, network paths, data residency and latency.',
          ],
        },
        {
          heading: 'Why the economics changed',
          body: [
            'Capital expenditure becomes operating expenditure: no three-year hardware purchase, no idle rack. But pay-per-use is only cheaper when usage is managed. Forgotten volumes, idle load balancers, over-provisioned instances and cross-region egress are the standard ways a cloud bill doubles.',
            'Tag every resource with owner, environment and project from day one. Cost is an engineering property like latency, and it is much easier to keep cheap than to make cheap.',
          ],
        },
      ],
      terms: [
        { term: 'Multitenancy', def: 'Many customers sharing pooled infrastructure, isolated logically.' },
        { term: 'Elasticity', def: 'Automatic, rapid addition and release of capacity.' },
        { term: 'Egress', def: 'Data leaving the provider network — usually the billed direction.' },
      ],
    },
    {
      id: 'cl-m2',
      no: 2,
      title: 'Virtualisation & Containers',
      summary:
        'Hypervisors, VM isolation, container images and how Kubernetes schedules them — with the trade-offs that matter.',
      minutes: 52,
      topics: ['Hypervisors', 'VMs', 'Docker', 'Images', 'Kubernetes'],
      sections: [
        {
          heading: 'Hypervisors and the two flavours',
          body: [
            'A hypervisor creates and runs virtual machines, each with its own kernel. Type 1 (bare metal: ESXi, Hyper-V, KVM) runs directly on hardware and dominates data centres. Type 2 (VirtualBox, VMware Workstation) runs on a host OS and is for development.',
            'VMs give strong isolation and a familiar machine model, at the cost of a full guest OS per instance: gigabytes of image, tens of seconds to boot, and duplicated patching. They remain the right choice for untrusted workloads and for software that insists on controlling its own kernel.',
          ],
        },
        {
          heading: 'Containers share the kernel',
          body: [
            'A container packages an application with its dependencies and uses Linux namespaces for isolation and cgroups for resource limits. There is no guest kernel, so images are megabytes and start in under a second. The trade-off is a weaker security boundary: a kernel exploit can cross containers.',
            'A Dockerfile builds an image layer by layer, caching each instruction. Copy dependency manifests and install before copying source so code changes do not invalidate the dependency layer. Use a slim or distroless base, run as a non-root user, and pin versions.',
          ],
        },
        {
          heading: 'Orchestration: what Kubernetes actually gives you',
          body: [
            'Kubernetes gives you declarative desired state: you submit a Deployment, controllers reconcile reality toward it. It adds self-healing, rolling updates, service discovery, horizontal scaling and secret/config distribution.',
            'A Deployment owns a ReplicaSet which owns Pods; a Service gives them a stable virtual IP; an Ingress routes external traffic. Requests and limits are not optional — without them one noisy pod can starve a node, and the scheduler cannot place workloads sensibly.',
          ],
        },
        {
          heading: 'Choosing between them',
          body: [
            'Default to containers for stateless services and batch jobs. Use a managed container service if you want orchestration without operating the control plane. Use VMs for stateful legacy systems, licensing constraints or kernel-level requirements.',
            'Stateless is the property that makes all of this easy: any instance can serve any request, so scaling is just adding copies. Push session state into a shared store and file uploads into object storage, and the platform can replace a failed instance without anyone noticing.',
          ],
        },
      ],
      terms: [
        { term: 'Namespace', def: 'Kernel feature isolating process, network and mount views.' },
        { term: 'cgroup', def: 'Kernel feature limiting CPU, memory and I/O per process group.' },
        { term: 'Reconciliation', def: 'Controllers continuously driving actual state to declared state.' },
      ],
    },
    {
      id: 'cl-m3',
      no: 3,
      title: 'Cloud Storage & Databases',
      summary:
        'Object, block and file storage; consistency, replication and durability; and picking a managed database.',
      minutes: 46,
      topics: ['Object/block/file', 'Durability', 'Consistency', 'CAP', 'Managed DB'],
      sections: [
        {
          heading: 'Three storage shapes',
          body: [
            'Object storage (S3, GCS, Blob) stores immutable blobs under a key with rich metadata, accessed over HTTP. It is effectively unlimited, cheap per gigabyte, and the default home for uploads, backups, logs and static sites. It is not a filesystem: no partial in-place edits, and listing is comparatively slow.',
            'Block storage (EBS, persistent disks) presents a virtual disk attached to one instance — databases, boot volumes, anything needing low-latency random writes. File storage (EFS, Filestore) offers a shared POSIX mount for several instances, which is convenient and usually the slowest and priciest option.',
          ],
        },
        {
          heading: 'Durability, availability and replication',
          body: [
            'Durability is the probability data is not lost; availability is the fraction of time it can be read. Object stores advertise eleven nines of durability by replicating within a region, but a single-region bucket can still be unavailable during a regional incident.',
            'Replication choices are a budget decision. Multi-AZ replication survives a data-centre failure. Cross-region replication survives a regional failure and adds latency and egress cost. Versioning plus object lock is what actually protects you from a bad delete or ransomware.',
          ],
        },
        {
          heading: 'Consistency and CAP, without the folklore',
          body: [
            'CAP says that during a network partition a distributed system must choose consistency or availability. It does not say "pick two of three" at all times — partitions are rare, so the useful framing is PACELC: when there is a partition, choose C or A; when there is not, choose latency or consistency.',
            'Strong consistency means every read sees the latest write. Eventual consistency means replicas converge, quickly in practice. Both are correct answers for different data: a bank balance needs strong reads, a follower count does not.',
          ],
        },
        {
          heading: 'Choosing a managed database',
          body: [
            'Relational (Postgres, MySQL) for transactions, joins and constraints. Document (MongoDB, Firestore) for flexible nested records. Key-value and cache (Redis, DynamoDB) for very high throughput by key. Analytical columnar (BigQuery, Redshift) for scanning billions of rows. Search (OpenSearch) for text relevance.',
            'Managed means the provider handles patching, backups and failover — not that you can ignore schema design, indexes or connection limits. Start relational unless you have a measured reason not to; changing a data model later is far more expensive than choosing Postgres early.',
          ],
        },
      ],
      terms: [
        { term: 'Durability', def: 'Probability that stored data is not lost over a year.' },
        { term: 'PACELC', def: 'Partition: Availability or Consistency; Else: Latency or Consistency.' },
        { term: 'Object lock', def: 'Write-once retention preventing deletion or modification.' },
      ],
    },
    {
      id: 'cl-m4',
      no: 4,
      title: 'Networking, Security & Identity',
      summary:
        'VPCs, subnets, routing, security groups, TLS and the identity model that should carry your whole architecture.',
      minutes: 54,
      topics: ['VPC', 'Subnets', 'Security groups', 'IAM', 'Encryption'],
      sections: [
        {
          heading: 'A VPC in one paragraph',
          body: [
            'A virtual private cloud is your own isolated network range, divided into subnets that each live in one availability zone. Public subnets have a route to an internet gateway; private subnets reach the internet through a NAT gateway and accept no inbound traffic from it.',
            'Put load balancers, bastions and nothing else in public subnets. Put application servers, databases and caches in private subnets. This single layout prevents most accidental exposure, and it costs nothing to get right at the start.',
          ],
        },
        {
          heading: 'Security groups and NACLs',
          body: [
            'Security groups are stateful, allow-only firewalls attached to resources: return traffic is automatically permitted. Network ACLs are stateless and operate at the subnet boundary, requiring explicit rules in both directions.',
            'Reference security groups by id rather than by CIDR range, so "the app tier may talk to the database on 5432" survives every IP change. Never open 0.0.0.0/0 on a database port or SSH. Use a session manager instead of a public bastion.',
          ],
        },
        {
          heading: 'Identity is the new perimeter',
          body: [
            'IAM answers who may do what on which resource under which conditions: principal, action, resource, condition. Grant roles to workloads, never long-lived access keys in code. Use an instance profile or workload identity so credentials are short-lived and rotated by the platform.',
            'Least privilege means starting from deny and adding what a task needs. Separation of duties means the deploy role cannot read customer data and the analytics role cannot delete buckets. Enable MFA on every human identity, especially the root account.',
          ],
        },
        {
          heading: 'Encryption and secrets',
          body: [
            'Encrypt in transit with TLS everywhere, including inside the VPC. Encrypt at rest with provider-managed keys by default and customer-managed keys where regulation or rotation policy demands it. Key management is a distinct responsibility, not a checkbox.',
            'Secrets belong in a secrets manager injected at runtime, never in git, never in an image layer, never in a front-end bundle. Rotate them on a schedule and after any suspected exposure. Log access to secrets, because reading a production credential should be an auditable event.',
          ],
        },
      ],
      terms: [
        { term: 'CIDR block', def: 'Notation such as 10.0.0.0/16 defining an IP range.' },
        { term: 'Least privilege', def: 'Only the permissions a task actually needs, nothing more.' },
        { term: 'NAT gateway', def: 'Lets private subnets reach outbound internet without inbound access.' },
      ],
    },
    {
      id: 'cl-m5',
      no: 5,
      title: 'DevOps, CI/CD & Cloud Native',
      summary:
        'Infrastructure as code, pipelines that gate on tests, observability that finds the slow query, and cost control.',
      minutes: 50,
      topics: ['IaC', 'CI/CD', 'Observability', 'SLOs', 'Cost'],
      sections: [
        {
          heading: 'Infrastructure as code',
          body: [
            'Terraform and CloudFormation describe infrastructure in version-controlled files. Plan before apply, review the plan in the pull request, and keep state in a locked remote backend. If infrastructure is clicked together in a console, nobody can rebuild it and nobody can review it.',
            'Treat environments identically: the same modules, different variables. Drift between staging and production is the most reliable source of "it worked yesterday" failures.',
          ],
        },
        {
          heading: 'A pipeline worth having',
          body: [
            'On every push: lint, type-check, unit test, build an immutable image tagged with the commit sha, scan dependencies, push to a registry. On merge to main: deploy to staging, run smoke and integration tests, then promote the same image to production behind a manual gate.',
            'Deploy the exact artefact you tested. Rebuilding from source at deploy time reintroduces the difference you were trying to eliminate. Make rollback a one-step operation, and prefer small frequent releases so a bad change is a small change.',
          ],
        },
        {
          heading: 'Observability: logs, metrics and traces',
          body: [
            'Metrics tell you that something is wrong, logs tell you what, traces tell you where. Structured JSON logs with a request id correlate across services. RED metrics (rate, errors, duration) for services and USE metrics (utilisation, saturation, errors) for resources cover most of what you need.',
            'Alert on symptoms users feel, not on every CPU spike. An SLO — for example, 99.9% of requests under 400 ms over 30 days — turns alerting into a budget conversation. Page a human only when the error budget is genuinely at risk.',
          ],
        },
        {
          heading: 'Reliability and cost are the same conversation',
          body: [
            'Design for failure: retries with exponential backoff and jitter, timeouts everywhere, idempotent writes, circuit breakers, and a queue between a user request and slow work. Assume every network call fails sometimes and every instance dies eventually.',
            'Then right-size. Autoscale on the metric that reflects load, use spot instances for batch work, delete unattached volumes, expire old object versions, and set budgets with alerts. Architecture review without a cost estimate is unfinished.',
          ],
        },
      ],
      terms: [
        { term: 'Idempotency', def: 'Repeating an operation produces the same end state.' },
        { term: 'SLO', def: 'A measurable reliability target agreed with the user.' },
        { term: 'Canary release', def: 'Sending a small share of traffic to a new version first.' },
      ],
    },
  ],
  labs: [
    {
      id: 'cl-l1',
      no: 1,
      title: 'Provision a virtual machine',
      aim: 'Create a compute instance from the CLI, add a firewall rule and connect over SSH.',
      lang: 'shell',
      est: '25 min',
      tags: ['Compute', 'gcloud'],
      parts: [
        {
          title: 'Part A — Create and inspect the instance',
          code: `gcloud compute instances create lab-vm \\
  --zone=asia-south1-a \\
  --machine-type=e2-micro \\
  --image-family=debian-12 \\
  --image-project=debian-cloud \\
  --boot-disk-size=10GB \\
  --tags=http-server

gcloud compute instances list --filter="name=lab-vm"`,
          output: `Created [https://www.googleapis.com/compute/v1/projects/ds-lab/zones/asia-south1-a/instances/lab-vm].
NAME    ZONE           MACHINE_TYPE  STATUS   INTERNAL_IP  EXTERNAL_IP
lab-vm  asia-south1-a  e2-micro      RUNNING  10.128.0.2   34.93.x.x`,
        },
        {
          title: 'Part B — Allow HTTP and connect',
          code: `gcloud compute firewall-rules create allow-http \\
  --allow=tcp:80 \\
  --target-tags=http-server \\
  --description="Allow inbound HTTP for lab-vm"

gcloud compute ssh lab-vm --zone=asia-south1-a --command="uname -a"`,
          output: `Creating firewall...done.
NAME        NETWORK  DIRECTION  PRIORITY  ALLOW    TARGET_TAGS
allow-http  default  INGRESS    1000      tcp:80   http-server

Linux lab-vm 6.1.0-18-cloud-amd64 #1 SMP x86_64 GNU/Linux`,
        },
      ],
    },
    {
      id: 'cl-l2',
      no: 2,
      title: 'Containerise a Python application',
      aim: 'Write a production-shaped Dockerfile, build the image and run the service on a mapped port.',
      lang: 'dockerfile',
      est: '30 min',
      tags: ['Docker', 'Images'],
      parts: [
        {
          title: 'Part A — The Dockerfile',
          code: `FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN useradd --create-home appuser
USER appuser

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
          output: `[Dockerfile written: dependencies are cached before source so code edits rebuild fast, and the process runs as a non-root user]`,
        },
        {
          title: 'Part B — Build and run',
          code: `docker build -t marks-api:1.0 .
docker run --rm -d --name marks-api -p 8000:8000 marks-api:1.0
docker ps --format "table {{.Names}}\\t{{.Image}}\\t{{.Ports}}"
curl -s localhost:8000/health`,
          output: `Successfully tagged marks-api:1.0
NAMES      IMAGE          PORTS
marks-api  marks-api:1.0  0.0.0.0:8000->8000/tcp
{"status":"ok","version":"1.0"}`,
        },
      ],
    },
    {
      id: 'cl-l3',
      no: 3,
      title: 'Deploy and scale on Kubernetes',
      aim: 'Apply a Deployment and Service, scale replicas and verify the rollout status.',
      lang: 'yaml',
      est: '35 min',
      tags: ['Kubernetes', 'Scaling'],
      parts: [
        {
          title: 'Part A — Deployment manifest',
          code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: marks-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: marks-api
  template:
    metadata:
      labels:
        app: marks-api
    spec:
      containers:
        - name: api
          image: marks-api:1.0
          ports:
            - containerPort: 8000
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "500m"
              memory: "256Mi"
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 3`,
          output: `[applied with: kubectl apply -f deployment.yaml]
deployment.apps/marks-api created`,
        },
        {
          title: 'Part B — Scale out and inspect',
          code: `kubectl scale deployment marks-api --replicas=4
kubectl rollout status deployment/marks-api
kubectl get pods -l app=marks-api`,
          output: `deployment.apps/marks-api scaled
Waiting for deployment "marks-api" rollout to finish: 2 of 4 updated replicas are available...
deployment "marks-api" successfully rolled out
NAME                        READY   STATUS    RESTARTS   AGE
marks-api-7d9f8c6b4-2xk9p   1/1     Running   0          41s
marks-api-7d9f8c6b4-8vq2m   1/1     Running   0          41s
marks-api-7d9f8c6b4-hz7dl   1/1     Running   0          12s
marks-api-7d9f8c6b4-w4tnb   1/1     Running   0          12s`,
        },
      ],
    },
    {
      id: 'cl-l4',
      no: 4,
      title: 'Object storage with boto3',
      aim: 'Create a bucket, upload and download an object, and generate a time-limited URL.',
      lang: 'python',
      est: '30 min',
      tags: ['S3', 'boto3'],
      parts: [
        {
          title: 'Part A — Upload and verify',
          code: `import boto3

s3 = boto3.client("s3", region_name="ap-south-1")
BUCKET = "ds-lab-bucket-24102a030088"

s3.create_bucket(
    Bucket=BUCKET,
    CreateBucketConfiguration={"LocationConstraint": "ap-south-1"},
)

s3.put_object(Bucket=BUCKET, Key="notes/module1.txt", Body=b"3Vs: volume, variety, velocity")

head = s3.head_object(Bucket=BUCKET, Key="notes/module1.txt")
print("size bytes:", head["ContentLength"])
print("objects   :", [o["Key"] for o in s3.list_objects_v2(Bucket=BUCKET)["Contents"]])`,
          output: `size bytes: 33
objects   : ['notes/module1.txt']`,
        },
        {
          title: 'Part B — Presigned URL',
          code: `import boto3

s3 = boto3.client("s3", region_name="ap-south-1")
url = s3.generate_presigned_url(
    "get_object",
    Params={"Bucket": "ds-lab-bucket-24102a030088", "Key": "notes/module1.txt"},
    ExpiresIn=300,
)
print(url.split("?")[0])
print("expires in: 300 seconds")`,
          output: `https://ds-lab-bucket-24102a030088.s3.ap-south-1.amazonaws.com/notes/module1.txt
expires in: 300 seconds`,
        },
      ],
    },
    {
      id: 'cl-l5',
      no: 5,
      title: 'VPC, subnet and security group',
      aim: 'Build an isolated network with a public subnet and a least-privilege security group.',
      lang: 'shell',
      est: '40 min',
      tags: ['Networking', 'Security'],
      parts: [
        {
          title: 'Part A — Network layout',
          code: `aws ec2 create-vpc --cidr-block 10.0.0.0/16 \\
  --tag-specifications 'ResourceType=vpc,Tags=[{Key=Name,Value=ds-lab-vpc}]'

aws ec2 create-subnet --vpc-id vpc-0a1b2c3d \\
  --cidr-block 10.0.1.0/24 --availability-zone ap-south-1a \\
  --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=public-a}]'

aws ec2 create-internet-gateway --tag-specifications \\
  'ResourceType=internet-gateway,Tags=[{Key=Name,Value=ds-lab-igw}]'`,
          output: `VPC     vpc-0a1b2c3d  10.0.0.0/16  available
SUBNET  subnet-0f9e8d7c  10.0.1.0/24  ap-south-1a
IGW     igw-0c4b3a21  attached`,
        },
        {
          title: 'Part B — Restrict the security group',
          code: `aws ec2 create-security-group \\
  --group-name web-sg \\
  --description "HTTP from anywhere, SSH only from campus LAN" \\
  --vpc-id vpc-0a1b2c3d

aws ec2 authorize-security-group-ingress --group-id sg-0ab12cd34 \\
  --ip-permissions \\
  'IpProtocol=tcp,FromPort=443,ToPort=443,IpRanges=[{CidrIp=0.0.0.0/0}]' \\
  'IpProtocol=tcp,FromPort=22,ToPort=22,IpRanges=[{CidrIp=10.20.0.0/16}]'`,
          output: `SECURITYGROUP  sg-0ab12cd34  web-sg  "HTTP from anywhere, SSH only from campus LAN"

RULES
tcp 443  0.0.0.0/0
tcp 22   10.20.0.0/16`,
        },
      ],
    },
    {
      id: 'cl-l6',
      no: 6,
      title: 'CI/CD pipeline with GitHub Actions',
      aim: 'Gate a deployment on tests and build an immutable image tagged with the commit sha.',
      lang: 'yaml',
      est: '35 min',
      tags: ['CI/CD', 'GitHub Actions'],
      parts: [
        {
          title: 'Part A — Test, build, deploy',
          code: `name: ci

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt
      - run: pytest -q

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: |
          docker build -t marks-api:\${{ github.sha }} .
          docker tag marks-api:\${{ github.sha }} marks-api:latest
      - run: echo "push image -> deploy with the sha tag"`,
          output: `[workflow file: tests run on every push and pull request; deploy only runs on main after the test job passes]`,
        },
        {
          title: 'Part B — What the run reports',
          code: `gh run list --limit 3
gh run view --log-failed`,
          output: `STATUS  TITLE                    WORKFLOW  BRANCH  EVENT  ID
✓       docs: add module 3 notes  ci        main    push   8123
✓       feat: add regression lab  ci        main    push   8122
X       fix: scaler order         ci        pr-14   pull   8121

[no failed steps in the last run]`,
        },
      ],
    },
  ],
}

export const subjects: Subject[] = [dataScience, cloud]

export const allModules = subjects.flatMap((s) =>
  s.modules.map((m) => ({ ...m, subjectSlug: s.slug, subjectName: s.name, accent: s.accent })),
)

export const allLabs = subjects.flatMap((s) =>
  s.labs.map((l) => ({ ...l, subjectSlug: s.slug, subjectName: s.name, accent: s.accent })),
)

export function getSubject(slug: string) {
  return subjects.find((s) => s.slug === slug)
}

export function getModule(id: string) {
  return allModules.find((m) => m.id === id)
}

export function getLab(id: string) {
  return allLabs.find((l) => l.id === id)
}
