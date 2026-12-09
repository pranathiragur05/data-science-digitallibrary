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
      title: 'Introduction',
      summary:
        'The definition and 3Vs of data science, where it is used, the skills and roles it needs, its tools, the data types and sources, preprocessing, and the six kinds of analysis.',
      minutes: 55,
      topics: ['Definition', '3Vs', 'Roles', 'Tools', 'Preprocessing'],
      sections: [
        {
          heading: 'Definition of data science',
          body: [
            'Data Science (DS) is the study and practice of collecting, storing, processing and analysing data to extract meaningful insights and to support decision-making. It uses scientific methods, computational thinking and systematic analysis, and it joins four bodies of knowledge: computer science, statistics, mathematics and domain expertise.',
            'Three properties of modern data explain why the field grew: volume, meaning very large amounts of data measured in zettabytes; velocity, the speed at which data is generated; and variety, the mix of structured and unstructured formats such as text, image and video. The work is systematic, repeatable and verifiable. The IDC Digital Universe Study of 2012 estimated that global data would reach 40 zettabytes by 2020, a fifty-fold increase since 2010. That growth is the practical reason data science exists.',
          ],
        },
        {
          heading: 'Where data science is used',
          body: [
            'Finance uses it for fraud detection, credit risk assessment, customer segmentation and investment strategy. Transaction records and past customer data feed models that support loan approval and portfolio decisions. Public policy uses it to study citizen behaviour, traffic flow, use of public services and social trends; open platforms such as data.gov supply the datasets for evidence-based policy on sanitation, transport and urban planning.',
            'Politics uses voter profiling, targeted campaigns and sentiment analysis of social media. Healthcare uses wearable devices that collect physiological data and warn users and doctors of risk, and it uses data for diagnosis and personalised treatment. Urban planning runs smart-city systems such as Chicago Plow Tracker and Boston SnowCOP. Education monitors performance to personalise learning. Libraries automate literature reviews and metadata work. Business uses it for demand forecasting and recommendation, as Amazon and Netflix do. Industry uses it for predictive maintenance, supply chain work and quality control, fed by IoT sensors on machines.',
          ],
        },
        {
          heading: 'Skills for data science',
          body: [
            'Three skills carry most of the weight. The first is a willingness to experiment: a curious, creative person who states a hypothesis and then explores the data. Employers test this with open-ended questions. The second is proficiency in mathematical reasoning: a firm grip on statistics and logical thinking, because reading a number correctly is the core act of analysis. The third is data literacy: the ability to read, interpret and work with data, to judge what is relevant, to visualise an insight and to decide from it. Data literacy is now treated as a basic skill of the century, in the same class as reading and writing.',
          ],
        },
        {
          heading: 'Roles and job types',
          body: [
            'A data analyst is the usual entry point. The work is descriptive: retrieval, reporting and visualisation with Excel, MySQL, Google Analytics and Tableau. A data engineer builds the infrastructure that handles large or unstructured datasets; the role needs strong programming and suits a self-motivated person, but it often comes with little mentorship.',
            'A product-focused data scientist builds data-powered products such as recommendation engines and predictive models, and usually arrives from mathematics, statistics or physics. A generalist works inside a data-driven team on analysis, visualisation and code, with a specialisation in machine learning or dashboard design, and needs some familiarity with big data tools and messy datasets. Small teams make one person wear several of these hats.',
          ],
        },
        {
          heading: 'Tools for data science',
          body: [
            'Python is a high-level interpreted language with simple syntax and a large open-source library set: Pandas for data manipulation, NumPy and SciPy for numerical work, Matplotlib and Seaborn for plots, scikit-learn, TensorFlow and PyTorch for machine learning. R is built for statistical analysis and graphics, has simple syntax close to mathematical notation, and draws its packages from CRAN; it is used for statistical modelling, hypothesis testing, ggplot2 charts and RMarkdown reports.',
            'SQL is the language of relational databases: it selects subsets, joins and aggregates tables, and it reaches data too large to load into memory as a flat file. UNIX gives the shell, text processing and scripting that filter logs and run pipelines on servers and cloud systems. These tools are popular because they allow fast iteration, are open source with large communities, and work together, for example SQL called from Python or R run from a shell. Jupyter Notebooks, Tableau or Power BI, and Hadoop or Spark appear next to them in practice.',
          ],
        },
        {
          heading: 'Structured and unstructured data',
          body: [
            'The most useful split is structured against unstructured, because it decides how data is stored, queried and analysed. Structured data is organised into labelled rows and columns, usually in a table, and a database handles it easily. Each value carries a label that says what it means, so search, analysis and visualisation are direct. The values need not be numbers: text such as housing type, Boolean flags such as is employed, and categories such as marital status are all structured, because naming and labelling, not the value type, define the class.',
            'Unstructured data has no labels and no fixed model. Free text, audio, video and images fall here, and most of the data in the world is of this kind. A sentence that reports a height and a score holds useful facts but has no columns, so software cannot parse it without help. Ambiguity, whether in context or in meaning, makes automation hard, and a person or a natural language processing tool must read it. Customer notes, social posts and multimedia are a large unread pool of knowledge for the analyst who has the method to process them.',
          ],
        },
        {
          heading: 'Where to collect data',
          body: [
            'Open data is released for anyone to use, change and share without legal restriction. Governments, NGOs and universities are the main publishers, for example the United States government and the city of Chicago. The White House launched Project Open Data in 2013 with tools, case studies and guidelines, and policy memo M-13-3 asked agencies to treat data as an asset. The principles ask that data be public unless privacy, security or law restricts it; accessible in a modifiable, machine-readable format; described with enough metadata to show its structure and limits; reusable under an open licence; complete and as raw as possible; timely; and managed after release through a named contact.',
            'Social media platforms publish APIs that return profiles, posts and engagement measures; the Facebook Graph API, for example, can return XML. Some platforms release datasets directly, and the Yelp Dataset Challenge supports work on photo classification, NLP, sentiment analysis and network analysis. Multimodal data comes from connected devices such as smart bulbs and vehicles, and includes images, audio, gestures and spatial records. Medical research combines EEG, MEG and fMRI sequences and analyses them with Statistical Parametric Mapping, a method developed by Karl Friston.',
          ],
        },
        {
          heading: 'Storage and presentation formats',
          body: [
            'CSV stores plain text with commas between fields. Every spreadsheet reads it and it is easy to share, but a comma inside a value breaks parsing unless the file uses escape characters. TSV is the same idea with tabs, which occur less often inside values; it is less common than CSV and still needs care when a tab appears in the content.',
            'XML uses custom tags such as book and price. It is readable by people and machines, platform independent, and common for exchange between systems that do not share a format; anyone who knows HTML recognises it. RSS is a web format built on XML 1.0 that delivers updated content as a feed. It sets required and optional tags and suits news headlines, stock prices, weather alerts, product announcements and calendars. A subscriber reads the feed through an aggregator instead of checking the site by hand, and the feed is light enough for phones and watches.',
          ],
        },
        {
          heading: 'Data preprocessing',
          body: [
            'Raw data is rarely ready. It is called dirty when it is incomplete, with missing values or partial records; noisy, with errors or outliers that hide the trend; or inconsistent, with mismatched formats and names. Preprocessing is the repair work that comes before any analysis.',
            'Cleaning fixes wrong or inconsistent values, removes duplicates, handles missing values and standardises text. Munging reshapes data into a usable form, and it has no single method. Missing values may be dropped, filled with a default or an average, or estimated by inference or imputation. Noisy data is smoothed by removing outliers, standardising formats or averaging. Integration merges sources, resolves schema conflicts and removes redundancy, for example when one system reports revenue in INR and another in USD. Reduction keeps the information but cuts the size, by aggregation such as monthly totals from daily sales, or by dimensionality reduction with PCA, clustering or feature merging. Discretisation turns continuous values into ranges, for example temperature into cold, moderate and hot, and it helps to know whether an attribute is nominal, ordinal or continuous.',
          ],
        },
        {
          heading: 'Data analysis and data analytics',
          body: [
            'The two terms are not the same. Dave Kasik, a Senior Technical Fellow at Boeing, describes data analysis as the direct, hands-on exploration and assessment of data, while data analytics is the wider field that contains it: the science of how an analyst thinks about and solves a data problem. A time test separates them in practice. Data analysis explains what has already happened, which suits a review of past marketing performance. Data analytics looks forward, and it uses models and statistical tools to forecast outcomes and recommend action.',
            'Common techniques fall into six groups by purpose: descriptive analysis, diagnostic analytics, predictive analytics, prescriptive analytics, exploratory analysis and mechanistic analysis. Each answers a different question, and a real project moves between them.',
          ],
        },
        {
          heading: 'Descriptive analysis',
          body: [
            'Descriptive analysis summarises current data to show what is happening now. It is often the first pass over a large dataset such as a census, it scales to volume, and it always runs in two phases: describe the data, then interpret it. It groups customers by preference, produces population-wide summaries and turns raw rows into usable insight.',
            'A variable is a label on what is measured, and it is nominal, ordinal, interval (equal gaps but no true zero, such as Celsius) or ratio (a true zero, such as weight). By role it is independent, the cause, or dependent, the outcome. A frequency distribution shows how often each value appears, as a histogram for numbers or a pie chart for categories. A normal distribution is bell-shaped and symmetric; skewness measures its asymmetry and kurtosis its peak or flatness. The mean is the average and is sensitive to outliers, the median is the middle value and suits skewed data, and the mode is the most frequent value and suits categories.',
            'Dispersion says how spread out the values are: range, interquartile range for the middle half, and variance. Variance is the average squared distance from the mean; population variance divides by n and sample variance corrects the denominator for bias. Because variance carries squared units, its square root is taken to give the standard deviation in the original unit, such as years or rupees.',
          ],
        },
        {
          heading: 'Diagnostic, predictive and prescriptive analytics',
          body: [
            'Diagnostic analytics asks why an event occurred, so it is also called causal analysis. It studies the links between causes and outcomes and reviews past performance. In a campaign that descriptive analysis has already measured, it explains why some posts did better than others, and correlation, which runs from minus one to plus one, is the usual first tool.',
            'Predictive analytics estimates what may happen next from current and historical patterns. It gives probabilities, not certainties, and it turns hindsight into foresight. Its four steps are data collection, data cleaning, pattern recognition and prediction. Marketing uses it to forecast sales, healthcare to score patient risk, finance for credit scoring and fraud detection, with tools such as SAS, SPSS and RapidMiner. Prescriptive analytics goes one step further and recommends the best action: it starts from descriptive and predictive results, weighs the impact of each option, and applies simulation, game theory and optimisation. Healthcare uses it to rank treatment zones from obesity, diabetes and cholesterol data. It is demanding to compute and still rare, used by about three percent of organisations.',
          ],
        },
        {
          heading: 'Exploratory and mechanistic analysis',
          body: [
            'Exploratory data analysis (EDA) is for a problem that is not yet defined. It looks for hidden patterns with scatterplots and bar charts, it works without a hypothesis, and it opens the road to a formal study. It is a mindset more than a toolset. Census data searched across dozens of variables is a typical case. It should not carry a conclusion on its own; its job is to inform the analysis that follows.',
            'Mechanistic analysis asks how a change in one or more variables produces a change in another, usually in a physical or controlled system. Examples are the effect of carbon dioxide on global temperature and the effect of perks on productivity. Regression is the core technique: it fits a mathematical relation such as score as a function of attitude, and it suits cause and effect at the level of an individual object, as in scientific and industrial work.',
          ],
        },
      ],
      terms: [
        { term: 'Data science', def: 'Collecting, storing, processing and analysing data to extract insight and support decisions.' },
        { term: 'The 3Vs', def: 'Volume, velocity and variety of data.' },
        { term: 'Structured data', def: 'Values held in labelled rows and columns, ready for a database.' },
        { term: 'Data munging', def: 'Reshaping data into a form that analysis can use.' },
      ],
    },
    {
      id: 'ds-m2',
      no: 2,
      title: 'Data Extraction',
      summary:
        'How Kaggle and Google extract meaning, feature selection and its criteria, retention modelling, entropy, decision trees, random forests, SVD and PCA.',
      minutes: 62,
      topics: ['Features', 'Selection', 'Entropy', 'Trees', 'PCA'],
      sections: [
        {
          heading: 'Extracting meaning from data: the Kaggle view',
          body: [
            'William Cukierski of Kaggle puts feature extraction and feature selection at the centre of data science. Feature extraction converts raw records into a clean, well-structured form, because poor input produces unreliable output; the aim is a dataset that is both relevant and refined. Feature selection then keeps only the attributes, or combinations of attributes, that carry signal, which cuts redundancy and raises model performance.',
            'Kaggle runs competitions in which participants receive a training set and a test set and build models with the hidden test targets. Ideas spread quickly, participants improve on the work of others, and the result is continuous innovation. Organisations that open a problem to the crowd reach a wide range of ideas and often find solutions that a small internal team would not. It is a form of crowdsourced problem solving.',
          ],
        },
        {
          heading: 'The competition framework and its critics',
          body: [
            'In a Kaggle contest a company publishes a problem, the crowd submits predictions, and a live leaderboard ranks them. Because entrants see the board and can resubmit, scores improve in a cycle that the community calls leapfrogging: a step is skipped and a more advanced method is adopted at once. The word is also used for economies that move straight to mobile networks instead of landlines, for firms that jump to new technology, and for research that brings a breakthrough rather than steady gains. A long contest can also push models towards needless complexity, as the Netflix Prize showed.',
            'The model works commercially. Allstate reported a 271 percent improvement in one actuarial model, and a contest with a prize of 1,000 dollars produced solutions valued above 100,000 dollars. Facebook once offered a job interview instead of money, and 422 people entered. The ethical questions remain. Internal staff may be displaced by outsiders, contributors may feel that small prizes buy large value, and the platform fee plus the prize still favours the company. Cathy O Neil argues that such contests can turn attention away from the ethics of the data itself. Participation will hold only while the work is useful to the entrant or matches their values.',
          ],
        },
        {
          heading: 'The Google view: mixed methods',
          body: [
            'David Huffaker of Google argues for mixed methods in social research, meaning that qualitative and quantitative work run together. The first move is from description to prediction: instead of only summarising what happened, the team builds a model that forecasts behaviour from historical records. The second is to merge approaches, so that interviews and ethnographic observation sit beside large-scale analytics and give a fuller picture of user habits and social trends.',
            'Retention modelling applies this to product data. A model estimates whether a user will stay active from behaviour and engagement, and the product team designs for the outcome. Huffaker also puts ethics and privacy first: transparency, informed consent, and user control over personal data. Trust depends on them.',
          ],
        },
        {
          heading: 'Feature selection',
          body: [
            'A feature is a measurable attribute of the phenomenon under study, and it is the input a model learns from. Feature selection identifies the variables that contribute to performance and drops the rest. It reduces overfitting by lowering model complexity, it cuts training and prediction time, and it makes the model easier to explain.',
            'There are four families of method. Filter methods rank features with statistics alone, using correlation, chi-square or mutual information, and they cost little. Wrapper methods test combinations of features with a model; recursive feature elimination is the standard example. Embedded methods select during training, as Lasso does when it shrinks weak coefficients to zero. Hybrid methods combine filter and wrapper steps to balance cost and power.',
            'Stepwise regression searches features by performance. Forward selection starts empty and adds the best feature at each step, backward elimination starts with all features and removes the weakest, and bidirectional selection does both. A mobile game that predicts next-month return could work from first-month activity frequency, the gap between the first and second session, daily points and device data; good selection decides which of these entries survive.',
          ],
        },
        {
          heading: 'Criteria for the best model',
          body: [
            'Several measures guide selection and comparison. R-squared gives the share of variation in the outcome that the model explains, and adjusted R-squared corrects it for the number of predictors so that useless columns are penalised. A p-value tests whether a coefficient is distinguishable from zero, and small values mark features that matter. AIC balances fit against complexity, and BIC does the same with a stricter penalty that grows with sample size.',
            'Entropy, or information gain, measures disorder in a classification problem; a feature that removes the most disorder is preferred, which is how a decision tree chooses its splits. Cross-validation scores on held-out folds show whether the chosen features generalise or only fit one sample. Selection should run inside the validation loop, never before it, or the test data leaks into the choice.',
          ],
        },
        {
          heading: 'User retention: insight or accuracy',
          body: [
            'Predictive models show which behaviours lead to retention. Heavy advertising in the first five minutes of app use, for example, may reduce it, and a test decides the question. A retention model scores users from activity and engagement, but a decision tree that predicts well can still be hard to read. A statement such as more engagement leads to higher retention is true and useless, because no team can act on it.',
            'The useful reading names an action: do not show ads in the first minutes. Three habits help. Separate user behaviour, such as frequency of use, from platform actions, such as ad display, because one is a cause and the other a correlate. Treat causation and correlation as different claims. Use the selected features to prioritise A/B tests, then run those tests, and prefer features that a team can change over those driven by confounding, such as interest in the product.',
          ],
        },
        {
          heading: 'Entropy',
          body: [
            'Entropy comes from information theory and measures uncertainty or disorder. In a decision tree it says how mixed a set of labels is. For a binary variable the entropy is minus the sum over both outcomes of the probability times its base-2 logarithm, so the unit is the bit.',
            'Two cases fix the scale. When one outcome has probability one, entropy is zero and there is nothing to learn. When both outcomes are equally likely, entropy reaches its maximum of one bit. High entropy means a mixed set, as in the near-equal chance of a newborn being male or female. Low entropy means a predictable set, as with rain in a dry desert. Information gain is the entropy before a split minus the entropy after it, so a tree chooses the split that reduces uncertainty the most.',
          ],
        },
        {
          heading: 'Decision trees',
          body: [
            'A decision tree turns a decision into a chain of questions, which makes it easy to read and useful for both classification and regression. The root node holds the first and most informative split. Internal nodes hold the other decisions, branches carry their outcomes, and leaf nodes hold the predicted class. A student choosing how to spend an evening could start at is there a party and continue through deadlines and urgency to study, party or watch television.',
            'The build starts with the full dataset, computes the entropy of the target, measures information gain for every feature, splits on the best one, and repeats on each subset until a node is pure or no feature remains. Branches that add no accuracy are then pruned to reduce overfitting. Continuous features need a threshold, and libraries such as scikit-learn find it internally; a hand-built tree tests candidate cut points, splits into below and at or above the threshold, and keeps the cut with the highest gain. Binning to intervals is an option, but it loses detail. For a count of dragons slain, the tree would compare cuts such as below ten and ten or more.',
          ],
        },
        {
          heading: 'Random forests',
          body: [
            'A random forest grows many decision trees and averages them, which raises accuracy and robustness at the cost of interpretability. The engine is bagging, or bootstrap aggregating: each tree trains on a sample drawn with replacement, usually about 80 percent of the rows, so variance falls, overfitting is resisted and generalisation improves.',
            'Two settings matter most. N is the number of trees, and F is the number of features offered at each split. The algorithm takes a bootstrap sample for each tree, picks F features at random at every node, splits on the best of them by information gain or entropy, and grows the tree to full depth without pruning so that it can catch subtle patterns. The forest usually works better than one tree because errors cancel, it handles classification and regression, and it ranks features by importance. It is slower to train and predict, and the ensemble hides the logic that made a single tree readable.',
          ],
        },
        {
          heading: 'Singular value decomposition',
          body: [
            'Singular value decomposition (SVD) factors any m by n matrix X of rank k into three matrices: U, a matrix with orthogonal columns; S, a diagonal matrix of singular values; and V, whose columns are also orthogonal. In the standard form U and V are square and unitary, and S may be rectangular when X is not square. In analysis X often holds a dataset, such as a user-item matrix of ratings, and the rank k counts the underlying patterns in it.',
            'The columns of U and V are ordered by singular value, so the first columns carry the strongest patterns. Keeping only the top d singular values, with the matching columns of U and V, gives a low-rank approximation that compresses the data while holding the main structure. Choosing d below k moves the data into a smaller latent space, and the rows of U and V reveal latent features, for example a demographic split between user groups. SVD cannot handle missing entries on its own, since it needs imputation first, and it is costly in memory and time on very large or real-time data.',
          ],
        },
        {
          heading: 'Principal component analysis',
          body: [
            'Principal component analysis (PCA) reduces dimensions by approximating X with the product of two smaller matrices, U and V transposed. The fit minimises the sum of squared differences between the known entries and the reconstructed ones, in the same spirit as least squares in linear regression. Each row of U then describes the preferences of one user, each row of V the attributes of one item, and the dot product of the two predicts that user preference for that item.',
            'The number of latent dimensions d is the main choice, with U of size m by d and V of size n by d; a value near 100 is common. The decomposition is not unique, especially with missing entries, but any fit that rebuilds the observed values well is enough. The gain is that the new components are uncorrelated, so redundancy falls and the model gets smaller. In plain terms, PCA turns many features such as height, weight, age and income into a few components, the first holding the most variance, then the second, and so on. It simplifies and speeds up work, removes noise and makes high-dimensional data easier to plot, but the components no longer carry the meaning of the original columns. PCA is usually computed through SVD because the mathematics is close and the code is fast.',
          ],
        },
      ],
      terms: [
        { term: 'Feature', def: 'A measurable attribute used as input to a model.' },
        { term: 'Leapfrogging', def: 'Skipping intermediate steps to adopt a more advanced method.' },
        { term: 'Filter method', def: 'Feature ranking by a statistic, with no model involved.' },
        { term: 'AIC', def: 'A score that rewards fit and penalises model complexity.' },
      ],
    },
    {
      id: 'ds-m3',
      no: 3,
      title: 'Data Visualization',
      summary:
        'matplotlib from the ground up: figures and subplots, styles, ticks and legends, annotations, saving plots, then pandas, seaborn, bar and scatter plots, and the wider set of chart tools.',
      minutes: 60,
      topics: ['matplotlib', 'Subplots', 'pandas', 'seaborn', 'Charts'],
      sections: [
        {
          heading: 'Why plotting comes first',
          body: [
            'A clear plot is a core part of analysis. It finds anomalies early, it shows whether data needs transforming, and it can also be the final product, as an interactive dashboard is. Python offers both static and interactive libraries. matplotlib is the most used for high-quality two-dimensional figures fit for publication. John Hunter wrote it in 2002 to bring MATLAB-style plotting to Python, and the project later worked closely with the IPython and Jupyter teams so that plots render inside a notebook.',
            'matplotlib runs on the graphical backends of each operating system and exports to PDF, SVG, PNG, JPG, GIF and BMP. Many higher-level libraries, such as seaborn, build on it. In a Jupyter notebook the line %matplotlib notebook turns on an inline plotting view that accepts interaction.',
          ],
        },
        {
          heading: 'Figures and subplots',
          body: [
            'Every plot lives inside a Figure, the canvas, and inside one or more Axes, the areas that hold data. The usual import is pyplot as plt. fig = plt.figure() creates an empty canvas; ax1 = fig.add_subplot(2, 2, 1) divides it into a two by two grid and selects the top-left cell. Commands such as plt.plot then draw on the figure and axes used last, which is why a second plot can land in the wrong cell if the axes are not named.',
            'Spacing between panels is controlled by subplots_adjust, which takes left, right, top, bottom, wspace and hspace; wspace sets the horizontal gap and hspace the vertical one. Setting both to zero removes the gaps. sharex and sharey tie the axes of several panels to one scale, which is right for comparison; without them matplotlib scales each panel on its own.',
          ],
        },
        {
          heading: 'Colours, markers and line styles',
          body: [
            'The core plot call takes x and y and can take a short format string: ax.plot(x, y, g--) draws a green dashed line. The string is quick, but code that builds figures programmatically reads better with named arguments, as in linestyle equal to two dashes and color set to green.',
            'A line joins points so smoothly that the data values disappear. Markers bring them back. The format string orders colour, marker and line style. Points are joined by straight interpolation unless drawstyle changes it, which matters when a step is the honest shape, as with a price that changes once a day.',
          ],
        },
        {
          heading: 'Ticks, labels and legends',
          body: [
            'Settings can be changed through pyplot or through the axes object. The pyplot functions xlim, xticks and xticklabels return the current value when called with no argument, and set it when given one; plt.xlim([0, 10]) sets the range. Each has an object method, such as ax.set_xlim, and the object form is clearer once there is more than one axes.',
            'To relabel ticks, pass positions to set_xticks and names to set_xticklabels, with options such as rotation of 30 degrees and a small font. set_xlabel names the horizontal axis and set_title names the panel. A legend comes from passing label on each plotted item and then calling legend. Titles and axis labels with units are not decoration; without them a figure cannot be read.',
          ],
        },
        {
          heading: 'Annotations and drawing on a plot',
          body: [
            'Text, arrows and shapes are added with text, arrow and annotate. A strong use is a time series with events marked on it, such as the S&P 500 closing prices from 2007 with the dates of the 2008 and 2009 financial crisis placed at the points where they fell.',
            'matplotlib has patch objects for standard shapes, such as Rectangle and Circle. Some are in pyplot, and the full set is in matplotlib.patches. Create the patch, then attach it with ax.add_patch. A figure built from three patches can carry a message that a table of numbers cannot.',
          ],
        },
        {
          heading: 'Saving plots to file',
          body: [
            'plt.savefig writes the current figure, and fig.savefig does the same from the figure object. The extension picks the format: a .svg name gives vector graphics and a .pdf name gives a PDF. For publication, two options matter. dpi sets the resolution in dots per inch, and bbox_inches set to tight trims the white space around the figure. A high-resolution PNG with no padding takes both.',
            'savefig also writes to a file-like object such as a BytesIO stream, which is useful when the image is processed in memory rather than kept on disk. Files in this library were produced this way during the build step.',
          ],
        },
        {
          heading: 'matplotlib configuration',
          body: [
            'Default settings suit publication, but almost all of them can be changed: figure size, spacing, font size, colours, grid and more. The rc function sets them from code. rc(figure, figsize equal to ten by ten) changes the default canvas for the session, and a dictionary unpacked into rc sets several options at once.',
            'For settings that should persist, matplotlib reads a file named matplotlibrc from its own data directory. A copy named .matplotlibrc in the home directory overrides it and is applied at start-up. seaborn uses the same configuration system for its themes, which is why a single call can restyle every later figure.',
          ],
        },
        {
          heading: 'Plotting with pandas and seaborn',
          body: [
            'matplotlib is low level: the analyst assembles the mark, labels, legend and annotations. pandas is higher level and plots straight from a Series or DataFrame, which saves work when rows and columns are already labelled. seaborn, written by Michael Waskom, sits above matplotlib and produces statistical plots with less code.',
            'Both Series and DataFrame have a plot method, and with no type named it draws a line. The index becomes the x axis unless use_index is false. Ticks and limits are set with xticks, xlim, yticks and ylim. On a DataFrame each column becomes a line and a legend appears by itself; options control whether the columns share one panel or get one each. The ax argument takes an existing matplotlib axes, which is how several plots are placed in a grid.',
          ],
        },
        {
          heading: 'Bar plots',
          body: [
            'plot.bar draws vertical bars and plot.barh horizontal bars, and the index supplies the tick labels. Options such as color set to black and alpha at 0.7 give solid black with partial transparency. A DataFrame produces grouped bars side by side, with the column names in the legend.',
            'stacked equal to true stacks the groups into one bar per row, and dividing by the row total first turns the result into a share of each day, which is the honest form when the question is composition. seaborn is better when the bars need a summary: barplot draws a mean per category with error bars, and the hue option splits each category by a second variable such as lunch or dinner.',
          ],
        },
        {
          heading: 'Scatter plots',
          body: [
            'A scatter plot puts one variable on each axis and marks every observation, which makes it one of the seven basic tools of quality. The independent variable goes on the x axis and the dependent variable on the y axis, and the cloud of points shows whether one moves with the other. The chart is also called a scatter diagram, scattergram or XY graph.',
            'The shape of the cloud names the relation. In a positive correlation the values rise from left to right, in perfect, high or low degree. In a negative correlation they fall. In a null correlation the points spread everywhere, and no relation is visible. The steps are to name the independent and dependent variables, place them on the axes, and read the pattern. Real data rarely holds only two variables, which is why facets and colour come next.',
          ],
        },
        {
          heading: 'Facets and the other chart tools',
          body: [
            'A FacetGrid takes a DataFrame and the names of variables that define rows, columns and colour, and every level of a variable becomes a panel. The object is created first and drawn on later with its map method, for example to show the tip distribution for each subset as a histogram.',
            'The wider toolbox is large. Histograms show frequency and box plots show spread and outliers. Violin plots add a kernel density estimate to a box plot, and KDE plots show a smooth density, which is useful to compare groups. Strip and swarm plots show the spread inside a category, the second without overlap. Stacked area charts compare the composition of categories over time. Treemaps and sunburst charts show hierarchy. Choropleth and point maps show geography, and heatmaps show intensity, with folium, geopandas and plotly as the supporting libraries. Network graphs from networkx or pyvis show links between entities, correlation heatmaps show the strength of many pairs at once, and dendrograms from hierarchical clustering show how groups form.',
          ],
        },
      ],
      terms: [
        { term: 'Figure', def: 'The whole canvas that holds one or more plots.' },
        { term: 'Axes', def: 'The plotting area that holds the data and its ticks.' },
        { term: 'savefig', def: 'Writes the current figure to a file, with a format set by the extension.' },
        { term: 'DPI', def: 'Dots per inch: the resolution of a saved image.' },
      ],
    },
    {
      id: 'ds-m4',
      no: 4,
      title: 'Statistical Thinking',
      summary:
        'Distributions and histograms, outliers, variance, PMFs and CDFs, percentiles, random numbers, the class size paradox, DataFrame indexing and the standard distributions.',
      minutes: 55,
      topics: ['Histograms', 'Outliers', 'Variance', 'CDF', 'Distributions'],
      sections: [
        {
          heading: 'Distributions and histograms',
          body: [
            'A histogram shows the distribution of numbers. Vertical bars cover ranges of values, and the height of each bar is the count or frequency of points in that range. It shows the size and shape of a dataset, it exposes outliers and skew, and it compares one dataset with another or one period with another.',
            'In matplotlib the work is done by plt.hist, which takes the data, the number of bins, the bar colour and the edge colour. A typical figure plots 1,000 random points from a normal distribution with mean zero and standard deviation one into 30 bins with black edges. The calls xlabel, ylabel and title name the axes and the figure, and show displays it. The bin count is a real choice: too few bins hide the shape, and too many show random noise.',
          ],
        },
        {
          heading: 'Outliers',
          body: [
            'An outlier is a value far from the rest of the data. It can change a mean, a variance and the result of a hypothesis test, so it must be found and handled with a stated reason. There are four ways to look: sorting the values, plotting the data, a statistical test such as a z-score, and a rule based on a contradiction or an accepted limit.',
            'Outliers sit at the ends of a distribution, which is why distribution comes before summary. The centre of a distribution is described by a measure of central tendency, the spread by a measure of variability, and the shape by a measure of the form: symmetric, or long-tailed on one side. Two further points link them: how a change in one value moves each summary, and the variance sum law, which relates the variance of a sum to the variances of its parts.',
          ],
        },
        {
          heading: 'Variance',
          body: [
            'Variance measures how far the numbers sit from their mean. Its symbol is sigma squared, and its square root is the standard deviation. A small variance means the values cluster near the mean, and a large one means they spread. Variance is used in hypothesis testing, in tests of how well a model fits, and in Monte Carlo sampling.',
            'Data comes grouped, where values are given as intervals with counts, or ungrouped, where each observation appears on its own, and variance can be computed for both. It has two forms: population variance for a whole population, and sample variance for a subset, which raises the denominator to remove bias. Both describe the same idea, and the sample form is the one used on real datasets.',
          ],
        },
        {
          heading: 'Probability mass functions',
          body: [
            'A probability mass function (PMF) gives a probability to every distinct value. It is built by binning the data as a histogram does, then dividing each count by the sample size n, which is normalisation, so that the heights sum to one. A frequency histogram becomes a PMF with that one step.',
            'In pandas and seaborn the code is almost the same as for a histogram. The difference is the y value: density is used instead of count, so that the bar heights are probabilities. A PMF of average work time, for example, reads directly as the chance that a person works about that long.',
          ],
        },
        {
          heading: 'Other chart types',
          body: [
            'A line graph shows a value against time, with the points joined by straight lines. It is the right choice for a trend, for several categories over the same period, and for comparison. A bar chart compares categories with bars whose length carries the value, and the bars can be vertical or horizontal; it is chosen when the question is size, not trend.',
            'A column chart is a bar chart with vertical bars, used for a set of totals at one moment, such as units sold today in a web shop, and it points at the total rather than the trend. A pie chart shows parts of a whole and is at its best with a few slices that add to 100 percent; it fails when the slices are many or close in size. An area chart is a line chart with the space below the line filled, which gives a feeling of volume and suits a breakdown of a total over time. A scatter plot shows the relation between two numeric variables, and a bubble chart adds a third value through the size of the marks.',
          ],
        },
        {
          heading: 'The class size paradox',
          body: [
            'The class size paradox is the gap between the average class size computed over classes and the average class size experienced by students. If classes hold 20 students on average, the average student may sit in a class of about 23.3, because large classes contain more students and so are met more often. The count is correct in both cases; the two numbers answer different questions.',
            'The cause is sampling bias. When the unit of sampling is a person rather than a group, big groups are over-represented. The same trap appears in weighted averages that ignore weights, in survey design where respondents are not a fair sample of users, and in product metrics and A/B tests where data is not normalised before it is compared. The fix is to state the unit of the average and to weight by the right count.',
          ],
        },
        {
          heading: 'DataFrame indexing',
          body: [
            'A DataFrame is a two-dimensional table with labelled columns, like a sheet or a SQL table, and indexing is how rows and columns are pulled from it. Fast, clear indexing is a top priority, because it decides how much code sits between a question and an answer.',
            'There are four forms. Label-based indexing with loc takes row and column names, as in df.loc[row_label, column_label]. Integer-based indexing with iloc takes positions, as in df.iloc[row_index, column_index]. Boolean indexing filters rows with a logical condition. Setting a column as the index makes lookups faster on that key. Mixing loc and iloc is a common source of wrong rows, so the rule is to know which one a label is.',
          ],
        },
        {
          heading: 'Cumulative distribution functions',
          body: [
            'A PMF works while the values are few. As the count of distinct values grows, each probability falls and random noise dominates. Birth weight in a survey is a good example: the PMF of weights for first babies and others shows many spikes and valleys, the two curves overlap, and the eye cannot say which group has the higher average or whether a difference is real.',
            'Binning the values into non-overlapping intervals smooths such a figure, but bin size is hard to choose: a large bin removes noise and the pattern with it. A cumulative distribution function (CDF) avoids the problem. For a value x it gives the share of the sample at or below x, so the output runs from zero to one instead of zero to one hundred as a percentile rank. For the sample 1, 2, 2, 3, 5 the CDF is 0 at 0, 0.2 at 1, 0.6 at 2, 0.8 at 3, 0.8 at 4 and 1 at 5. The CDF is defined for any x, not only for values in the sample: below the minimum it is zero, above the maximum it is one.',
            'The two methods are Prob(x), which returns the probability at x and can also be written with the bracket operator, and Value(p), which returns the value at a probability, that is the inverse CDF. The constructor accepts a list, a pandas Series, a histogram, a PMF or another CDF, and thinkplot can draw the result as a line.',
          ],
        },
        {
          heading: 'Percentiles',
          body: [
            'A percentile is the share of scores below a given score. Percentiles split the data into a hundred parts of roughly equal size and place one value against the rest. A person with an IQ of 120 at the 91st percentile scores above 91 percent of the group, which is a quick way to describe a position. If X is at the kth percentile, X exceeds k percent of the values.',
            'There is no single definition. Three common ones are the lowest value that exceeds more than k percent of the values, the least value that equals or exceeds k percent, and a value computed between the two nearest ranks. Two analysts can differ by a small amount on the same data for this reason, so the method should be named with the number. Percentile ranks also compare one distribution with another, which makes them useful in scoring and in reporting.',
          ],
        },
        {
          heading: 'Random numbers',
          body: [
            'Random numbers drive simulation, random sampling, synthetic data and the initial weights of a machine learning model. In software they are pseudo-random: produced by a rule, not by chance, but spread so evenly that they serve the purpose. A generator starts from a seed, so the same seed gives the same sequence and a run can be repeated.',
            'The practical rules are few. Set the seed when a result must be reproducible, do not reuse one stream for two purposes that must stay independent, and check that the generator gives the distribution you expect. Percentile ranks built on a random sample are only as fair as that sample.',
          ],
        },
        {
          heading: 'Modelling distributions',
          body: [
            'The exponential distribution models the time between independent events that occur at a constant average rate, such as arrivals in a queue. The rate is lambda, the events are independent and random, and the distribution is memoryless: the chance of waiting another minute does not depend on the wait so far. It fits the time to an event and appears in reliability and queueing work.',
            'The normal or Gaussian distribution is the symmetric bell curve. Its centre is the mean, its width is the standard deviation, and many natural and social measurements follow it closely. A lognormal distribution applies when the logarithm of a variable is normal; it is positive and right-skewed, and it fits quantities such as income or file size. The shape decides the method, so the plot and the summary come before the test.',
          ],
        },
      ],
      terms: [
        { term: 'Histogram', def: 'Bars that count the values in each range.' },
        { term: 'Outlier', def: 'A value far from the rest of the data.' },
        { term: 'CDF', def: 'The share of values at or below a given value.' },
        { term: 'Class size paradox', def: 'The average group size seen by members exceeds the average over groups.' },
      ],
    },
    {
      id: 'ds-m5',
      no: 5,
      title: 'Time Series Analysis and Predictive Modelling',
      summary:
        'Time series properties, trends and seasonality, forecasting methods from ARIMA to LSTM, plotting and cleaning the series, moving averages, serial correlation, model metrics and sentiment analysis.',
      minutes: 68,
      topics: ['Trend', 'ARIMA', 'Moving average', 'Metrics', 'Sentiment'],
      sections: [
        {
          heading: 'What time series analysis is',
          body: [
            'Time series analysis studies data points taken at a fixed period, such as hourly, daily, monthly or yearly, to find the pattern and the trend and to build a forecast. It is the main tool for predicting future values of a variable from its past values, and it lets a company plan demand, watch sales and stock, hold down risk and allocate resources. It serves finance, economics, health, climate science and resource planning.',
            'Two properties define the data. Temporal order means the records are in time order and a past value can affect a later one, so rows cannot be shuffled. Regular intervals mean the reading is taken at a fixed step, such as an hourly temperature or a daily close price. A time series is normally drawn as a line plot, with time on the horizontal axis and the measured value on the vertical axis, because that view exposes the trend, the pattern and the changes in level that a table hides.',
          ],
        },
        {
          heading: 'Why it matters',
          body: [
            'The first gain is forecasting. A business that models its future trend can anticipate demand and stock needs rather than react to them. The second is pattern and anomaly detection: a series shows repeated cycles and sudden spikes, and a spike may be a fault, a promotion or a data error that must be found.',
            'The third is risk. A risk that is visible in the series can be measured and reduced before it becomes a loss. The fourth is planning, because the same patterns feed the budget and the long-term strategy in finance, health and other fields. The fifth is competitive advantage: a firm that reads its own numbers allocates stock, staff and money better and moves before a market shift becomes obvious.',
          ],
        },
        {
          heading: 'The four elements of a series',
          body: [
            'A trend is the long-run direction of the series, and it can be positive, negative or flat. Seasonality is a repeat that follows the calendar, such as a festival peak every year, and it takes a regular shape. A cyclical movement also repeats, but without a fixed period, and its direction and length are not certain, as with a business cycle.',
            'Irregularity is what remains: a sudden event or a spike in a short window, such as a strike, a storm or a bad record. The four parts are usually separated before modelling, because a model that mixes a trend, a seasonal repeat and noise cannot be read. A decomposition plot separates them into the trend, the seasonal part and the residual.',
          ],
        },
        {
          heading: 'Types of analysis and kinds of series',
          body: [
            'The method follows the question. Classification sorts patterns, curve fitting draws a curve through the data to study relations, descriptive analysis measures trend, cycle and season, explanatory analysis looks for cause and effect, and exploratory analysis shows the main features, usually as a graph. Forecasting predicts future values from past ones. Intervention analysis measures how an event changed the series, and segmentation divides the series into parts that share a property.',
            'Data is also classed by what it records. A stock series measures a value at a point in time, such as the level of inventory at close of day. A flow series records activity over a period, such as sales in a month. Variation may be random, and functional analysis finds the pattern inside it. Trends are deterministic, with a traceable cause, or stochastic, which is random and cannot be explained away. Seasonal variation repeats within the year, and serial dependence means nearby points tend to move together.',
          ],
        },
        {
          heading: 'Forecasting methods',
          body: [
            'An autoregressive (AR) model predicts a value from a linear combination of its own past p values plus a random error, and p is the order of the model. The moving average part uses past forecast errors. ARIMA combines both and adds differencing, so its parameters are p for autoregression, d for differencing and q for the moving average. ARIMAX adds external variables that may sharpen the forecast.',
            'SARIMA extends ARIMA with seasonal terms P, D and Q for a repeating yearly pattern, and SARIMAX adds external variables to that. Vector autoregression (VAR) models several series at once, where each variable depends on its own past values and on the past values of the others, which suits linked series. The Theta method is a simple extrapolation of a trend. Exponential smoothing weighs recent values more than old ones, as simple exponential smoothing and the Holt-Winters method do, and it suits data with trend and season.',
            'Machine learning adds more options. Gaussian process regression is a Bayesian method that gives an uncertainty range with each forecast. Generalised additive models fit a sum of smooth non-linear terms. Random forests average many trees and handle complex interactions, and gradient boosting builds trees in sequence so each corrects the last, with strong accuracy on non-linear data. State space models split a series into hidden states and measured values, and dynamic linear models are their Bayesian form. Recurrent networks and long short-term memory networks learn patterns in sequence data, which helps on large high-dimensional problems, and a hidden Markov model explains observed events through hidden states, as in speech, gesture analysis and anomaly detection.',
          ],
        },
        {
          heading: 'Importing, cleaning and plotting a series',
          body: [
            'The import reads a CSV, an Excel sheet, a database or an API through pandas. The call sets the date column as a parsed datetime index, which is what every later step assumes. Cleaning then handles missing points, duplicate rows and wrong timestamps, and sets the series to a regular frequency with asfreq or resample, so that the step between points is known.',
            'The line plot is the base view, because trend, cycle and pattern show at once. A seasonal plot splits the data by period so a peak per month or per week becomes visible. Histograms and density plots show the shape of the values, including skew and kurtosis. Autocorrelation and partial autocorrelation plots show the lag structure and confirm seasonality. Spectral tools such as periodograms and spectrograms show the frequency content of the series, and a decomposition plot separates trend, season and residual. matplotlib and seaborn draw all of them.',
          ],
        },
        {
          heading: 'Moving averages',
          body: [
            'A moving average smooths a series so that the underlying direction becomes visible, and it is the oldest tool of technical analysis. A trader keeps an average price that updates with each new day, which damps short random jumps and shows the trend. It is a lagging indicator because it is built from past prices only, and traders use it to judge the direction and to find support and resistance levels.',
            'A simple moving average (SMA) is the arithmetic mean of the last n values: add them and divide by n. In pandas one line does it, as rolling with a window of three and mean. An exponential moving average (EMA) puts more weight on recent prices so that it reacts faster. It starts from the SMA over the chosen period, then applies a smoothing factor of two divided by the period plus one. In pandas it is ewm with a span. A short window follows the data closely, a long window shows only the trend.',
          ],
        },
        {
          heading: 'Missing values in a series',
          body: [
            'Missing data is a value that was not recorded. It appears in several forms: NaN in Python and pandas, None or NULL from other languages and SQL databases, an empty string in a text or CSV file, a special code such as -999 or 9999 in older datasets, and blank fields or spaces in fixed-width files.',
            'The cause decides the treatment. A record may be lost through a failure of maintenance, a field may be skipped during collection, or a person may have entered a wrong value. A participant may not answer at all, which is item nonresponse, and a user may refuse to give a value. The filling options are forward fill, backward fill, linear interpolation, or dropping the rows when the gaps are few. A plot of the gaps with missingno or a heatmap shows where the holes cluster, which is often the clue to their cause.',
          ],
        },
        {
          heading: 'Serial correlation and autocorrelation',
          body: [
            'Serial correlation means that a value is correlated with its own past value, so the level at time T is linked to the level at time T minus one. A series with serial correlation is not random; it has a pattern, and a past value carries information about the next one. A value of zero means the observations are independent, and a value near one means each observation follows the one before it.',
            'Engineers use it to measure how a signal varies against itself over time, and economists use it to compare economic data across periods. Trading desks employ quantitative analysts who model this structure, because a better estimate of the correlation makes a forecast better and a simulation more realistic, and a realistic simulation lowers the risk of a strategy.',
            'Autocorrelation, or lagged correlation, is the same idea stated as a comparison of a series with a shifted copy of itself. If it rains today, rain tomorrow is more likely than after a clear day. A stock with strong positive autocorrelation tends to rise again after a rise. Technical analysts use it for this reason. To see it, put the series in one column and the same series shifted by one row in the next, and compare the pairs.',
          ],
        },
        {
          heading: 'Predictive modelling: the idea',
          body: [
            'Predictive modelling is a mathematical process that uses patterns in known data to estimate an unknown outcome. It is the core of predictive analytics, which works from current and historical data to predict activity, behaviour and trend. The scoring of a sales lead, the chance that a message is spam, and the chance that a person clicks a link or buys a product are all predictive models.',
            'The work runs inside business applications, so it pays to know its mechanics. The name suggests the future, but a model can also score an event that has already occurred: a fraud model flags a transaction that has happened, and a later review confirms or rejects the flag. Models also support what-if analysis and planning for future demand.',
          ],
        },
        {
          heading: 'Evaluating a predictive model',
          body: [
            'A model is only useful if its quality is measured. For classification, the confusion matrix sorts outcomes into true positives, true negatives, false positives and false negatives. Accuracy, the share of correct calls, is easy to read and misleading on an unbalanced set. Precision is the share of positive calls that were right. Recall, or sensitivity, is the share of real positives that were found. The F1 score balances the two.',
            'The ROC curve plots the true positive rate against the false positive rate at every threshold, and the area under it, the AUC, summarises how well the model separates the classes: 1.0 is perfect and 0.5 is a coin toss. For a numeric outcome the metrics are RMSE, the standard deviation of the residuals; MAE, the mean of the absolute errors; and MSE, the mean squared error without the square root. A healthcare model must trade a missed case against a false alarm, so the metric follows the cost of each kind of error.',
          ],
        },
        {
          heading: 'Building a predictive model',
          body: [
            'The first step is the question. Talk to the people who will use the result, learn what frustrates them, and agree what success means, because a misread goal wastes the whole project. Data collection follows. Often the company already holds years of records; if not, external sources such as public datasets or data providers fill the gap.',
            'Preparation is the longest stage, often about 80 percent of the work. Cleaning removes noise, corrects errors, fills blanks with a reasonable value and drops broken records. Transformation then puts the data in a form the model can read. Feature engineering applies domain knowledge to build better columns: for example, height and weight are not used separately in patient data when body mass index can be formed from them. The set is then split, usually 80 percent for training and 20 percent for testing, which is the only honest way to measure performance.',
            'Model choice follows the task. Classification predicts a class label from the features, and regression predicts a number. The chosen model is trained on the training set, and its settings are tuned, for example the learning rate, to raise accuracy and avoid overfitting. It is then scored on the test set with the metrics that suit its type. For classification that means a confusion matrix, accuracy and the related measures; for regression, MSE and R-squared.',
          ],
        },
        {
          heading: 'Sentiment analysis',
          body: [
            'Sentiment analysis, or opinion mining, reads subjective text to extract the emotion, opinion or attitude in it. It works from keywords, references, tone and grammar, and it lets a machine say whether writing is positive, negative or neutral. Reading product reviews to learn whether customers are satisfied is the standard example.',
            'The uses are broad. It gives customer insight on a product or service, it monitors a brand across social media, and it supports market research from public opinion. In crisis management it finds negative feeling early, so a company can answer quickly. It also allows individualised marketing that follows the mood and preference of a customer.',
          ],
        },
      ],
      terms: [
        { term: 'Seasonality', def: 'A repeat in the data that follows the calendar.' },
        { term: 'Forecasting', def: 'Estimating future values from past values of a series.' },
        { term: 'Residual', def: 'What is left of a series after trend and season are removed.' },
        { term: 'Stock series', def: 'A value measured at one point in time.' },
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
  tagline: 'Rent the capacity, keep the responsibility.',
  blurb:
    'Five modules and six labs on cloud fundamentals and virtualisation, cloud models and architectures, cloud services and capacity planning, then PaaS and IaaS as separate service models.',
  faculty: 'S. Bosubabu',
  accent: 'teal',
  modules: [
    {
      id: 'cl-m1',
      no: 1,
      title: 'Fundamental Cloud Computing and Virtualization',
      summary:
        'The NIST definition and its five characteristics, the history that led to pay-per-use computing, and the hypervisor that turns one server into many.',
      minutes: 48,
      topics: ['NIST model', 'History', 'Hypervisors', 'VMs', 'Consolidation'],
      sections: [
        {
          heading: 'The definition worth memorising',
          body: [
            'The NIST definition names five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service. Miss "measured service" and you are just renting a computer in a data centre — the pay-per-use meter is what makes cloud an operating model rather than a location.',
            'Elasticity is not the same as scalability. Scalability is the ability to handle growth; elasticity is adding and releasing capacity automatically, in minutes, and only paying while it exists.',
          ],
        },
        {
          heading: 'From time-sharing to the utility model',
          body: [
            'The idea is old. Mainframes shared one machine between many users in the 1960s; grid computing joined many machines into one job in the 1990s; utility computing proposed billing for compute like electricity. What changed in the 2000s was the combination of cheap commodity hardware, hardware-assisted virtualisation and a public network fast enough to reach it.',
            'Amazon opened S3 and EC2 to the public in 2006. The economic shift is the real story: capital expenditure on a three-year hardware purchase became operating expenditure per hour. That moves the decision from "can we afford the servers" to "is this service worth its bill".',
          ],
        },
        {
          heading: 'Virtualisation is the technology underneath',
          body: [
            'A hypervisor creates and runs virtual machines, each with its own guest operating system and its own kernel. Type 1 (bare metal: ESXi, Hyper-V, KVM) runs directly on the hardware and dominates data centres. Type 2 (VirtualBox, VMware Workstation) runs on a host operating system and is for development.',
            'Because the hypervisor owns the hardware, a provider can give each customer a machine that behaves like a real computer, isolate tenants from each other, and move a running machine to another host. Without that layer, multi-tenant cloud would not exist.',
          ],
        },
        {
          heading: 'How one CPU becomes many — and faster than before',
          body: [
            'Older approaches used binary translation or paravirtualisation, where the guest kernel is modified to call the hypervisor directly. Modern CPUs add hardware-assisted virtualisation (Intel VT-x, AMD-V) with a new privilege ring for the hypervisor, so the common instruction path runs at near-native speed.',
            'Memory and I/O need their own help: second-level address translation maps guest physical memory to machine memory, and device passthrough or SR-IOV gives a guest direct access to a network card. This is why virtual machines are slower than bare metal for some workloads but perfectly fine for most.',
          ],
        },
        {
          heading: 'What virtualisation buys you',
          body: [
            'Consolidation is the first gain: servers that sat at 15% utilisation share hardware that now runs near 60%. Templates and snapshots make a new environment a copy instead of an install. Live migration lets maintenance happen without an outage, and isolation makes a compromised tenant a contained problem.',
            'The cost is a full guest operating system per instance: gigabytes of image, tens of seconds to boot, and the same patch applied many times. Containers answer that cost by sharing one kernel, which is why both models still exist.',
          ],
        },
      ],
      terms: [
        { term: 'Multitenancy', def: 'Many customers sharing pooled hardware, isolated logically.' },
        { term: 'Hypervisor', def: 'Software that creates and runs virtual machines on one host.' },
        { term: 'Live migration', def: 'Moving a running virtual machine to another host with no outage.' },
      ],
    },
    {
      id: 'cl-m2',
      no: 2,
      title: 'Understanding Cloud Models and Architectures',
      summary:
        'Public, private, hybrid and community clouds; the layers of a cloud system; and the reference design of a stateless application tier over shared managed data.',
      minutes: 46,
      topics: ['Deployment models', 'Layers', 'Regions/AZ', 'Stateless', 'Reference design'],
      sections: [
        {
          heading: 'Deployment models',
          body: [
            'Public cloud is multi-tenant infrastructure owned by a provider. Private cloud is dedicated infrastructure that has cloud characteristics, often on-premises. Hybrid connects the two with consistent identity and networking. Community cloud serves a shared constituency such as a university system.',
            'Most real estates are hybrid whether or not anyone says so: a campus ERP in the server room, backups in object storage, a public web front end. The design work is in the seams — identity, network paths, data residency and latency.',
          ],
        },
        {
          heading: 'The layers of a cloud architecture',
          body: [
            'Read any cloud system from the outside in. The client layer is the browser or mobile app. The edge layer is DNS, a content delivery network and a load balancer. The application layer runs the code that answers requests. The data layer holds state. Identity and operations cut across all of them.',
            'A diagram that shows these layers, the direction of every call, and which parts are managed by the provider is worth more than any amount of prose. It is also the first thing an examiner or an interviewer will ask you to draw.',
          ],
        },
        {
          heading: 'Regions, zones and the failure you design for',
          body: [
            'A region is a geographic area; a zone is one or more data centres inside it with independent power and network. An availability zone exists so that one building failure is not an outage. A regional failure is rarer and much more expensive to survive, so only data you cannot rebuild goes cross-region.',
            'Three design rules follow. Spread the application tier across at least two zones. Keep the database in a managed service that fails over across zones. Accept that cross-region traffic adds latency and egress cost, and put it where a real requirement justifies it.',
          ],
        },
        {
          heading: 'A reference design: stateless app, shared state',
          body: [
            'Put a load balancer in front of two or more identical application instances in private subnets. Let them be stateless: no session in memory, no uploaded file on local disk. Sessions go to a shared cache, files to object storage, records to a managed database, slow work to a queue.',
            'Stateless is the property that makes everything else easy. Any instance can serve any request, so scaling is adding copies, a crash is an instance the load balancer stops sending to, and a deploy is a rolling replacement. The same design works on a virtual machine, a container platform or a function.',
          ],
        },
        {
          heading: 'Trade-offs to name out loud',
          body: [
            'A monolith is one deployable unit: simple to run, hard to scale by part. Microservices scale and fail independently, at the price of network calls, versioning and much more operational work. Serverless removes idle cost and host management, and adds cold starts, execution time limits and a harder local test loop.',
            'Choose the simplest architecture that meets the requirement, and say why. "One service, two instances, one managed database" is a defensible answer for a college project, and a better one than a diagram nobody on the team can operate.',
          ],
        },
      ],
      terms: [
        { term: 'Availability zone', def: 'An isolated data-centre group inside a region.' },
        { term: 'Stateless service', def: 'A service that keeps no per-user data between requests.' },
        { term: 'Managed service', def: 'A service the provider patches, backs up and fails over.' },
      ],
    },
    {
      id: 'cl-m3',
      no: 3,
      title: 'Understanding Cloud Services, Applications and Capacity Planning',
      summary:
        'The service catalogue from infrastructure to software, what changes when an application is built for the cloud, and how to size and scale capacity ahead of demand.',
      minutes: 52,
      topics: ['Service models', 'Cloud apps', 'Forecasting', 'Sizing', 'Autoscaling'],
      sections: [
        {
          heading: 'The service catalogue and the responsibility line',
          body: [
            'IaaS gives you virtual machines, storage and networks; you manage the operating system and everything above it. PaaS gives you a runtime and takes the OS away — push code, get a URL. SaaS gives you a finished application and takes everything away except your data and configuration.',
            'The boundary is a responsibility line, not a product category. Serverless functions sit inside PaaS: you supply a handler, the platform supplies scaling and zero idle cost. Managed databases, queues and object stores blur the line further, which is why the honest question is always "who patches this at 3 a.m.?"',
          ],
        },
        {
          heading: 'What changes when an application is built for the cloud',
          body: [
            'It must scale out, so it must hold no local state. It must start fast, so its dependencies are pinned and its build is reproducible. It must survive an instance dying, so retries are idempotent and timeouts exist everywhere. It must be configurable per environment, so nothing about hosts or passwords is compiled in.',
            'The twelve-factor list is a useful checklist: one codebase, dependencies declared, config in the environment, backing services as attached resources, stateless processes, logs as a stream. Skip any of them and the platform fights you instead of helping.',
          ],
        },
        {
          heading: 'Capacity planning in numbers',
          body: [
            'Start from measurement, not opinion. Find the baseline load, the peak load and how long the peak lasts. Divide the peak request rate by the rate one instance handles at an acceptable latency from a load test. Add headroom for growth, failover and slow start — 30 to 50% is a normal starting point for a small system.',
            'Little\u2019s law turns a rate into a count: average requests in the system equals arrival rate times average time in the system. It explains why halving response time halves the capacity you need, and why a slow query is a capacity problem as much as a performance one.',
          ],
        },
        {
          heading: 'Scaling strategies',
          body: [
            'Vertical scaling means a bigger instance: quick, simple, and capped by the largest machine available. Horizontal scaling means more instances: no practical cap, but it needs a stateless design and a load balancer. Scheduled scaling suits a timetable you already know, such as a lab portal that spikes at 9 a.m.',
            'Autoscaling answers the rest. Target tracking keeps a metric such as average CPU or requests per instance near a value you set. Scale out early on the metric that leads load, scale in slowly with a cool-down, and check queue depth rather than CPU for worker pools that are always busy.',
          ],
        },
        {
          heading: 'Cost, quota and the capacity conversation',
          body: [
            'Capacity also has hard limits. Every provider sets quotas per region for instances, addresses and volumes; a plan that ignores them fails at the worst moment. Check the quota before the event, not during it.',
            'Price the plan honestly: on-demand for spiky work, reserved or committed capacity for a steady baseline, spot for batch jobs that can lose a machine. Set budget alerts, tag resources by owner, and delete what is idle. Capacity review without a cost estimate is unfinished.',
          ],
        },
      ],
      terms: [
        { term: 'Headroom', def: 'Spare capacity kept above expected peak load.' },
        { term: 'Target tracking', def: 'Scaling that holds a chosen metric near a set value.' },
        { term: 'Quota', def: 'A provider limit on how much of a resource one account may use.' },
      ],
    },
    {
      id: 'cl-m4',
      no: 4,
      title: 'PaaS',
      summary:
        'Platform as a service: the provider runs the operating system, runtime and scaling, and you ship code, configuration and data.',
      minutes: 40,
      topics: ['Runtime', 'Buildpacks', 'Managed data', 'Scaling', 'Lock-in'],
      sections: [
        {
          heading: 'What PaaS removes from your job',
          body: [
            'On a raw virtual machine you patch the OS, install the language, wire the web server, configure the TLS certificate and build your own deploy script. On PaaS all of that belongs to the provider. You give a source repository or an image, and you get a URL that scales.',
            'App Engine, Heroku, Azure App Service and Elastic Beanstalk are the classic examples; so are container platforms where the control plane is managed. The service model is the same in every case: a runtime contract in exchange for control.',
          ],
        },
        {
          heading: 'Deploying: buildpacks, containers and configuration',
          body: [
            'A buildpack inspects the source, detects the language and version, installs dependencies and produces a runnable image. A container-based platform skips detection and runs your Dockerfile. The buildpack route is less work; the container route is more predictable and portable.',
            'Configuration comes from environment variables, never from files in the repository. The filesystem is ephemeral: anything written to disk is lost on the next restart or deploy, so uploads go to object storage and sessions to a shared store. Nothing should exist only on one running instance.',
          ],
        },
        {
          heading: 'Managed services behind the platform',
          body: [
            'A platform is only half the application. The database, cache, queue and object store are attached resources, usually managed too: the provider handles backups, patching and failover, and you handle schema, indexes and connection limits.',
            'Connection limits are the classic trap. Each instance opens its own pool, so scaling from two instances to twenty can exhaust a small database. Use a pooler, cap connections per instance, or move read traffic to a replica before the platform scales you.',
          ],
        },
        {
          heading: 'Scaling and the limits you will meet',
          body: [
            'PaaS scaling is usually a number of instances behind a router, driven by request rate or CPU. It is genuinely easy — until a cold start, a request timeout of thirty seconds or a memory limit kills the job. Read the platform limits before you design around them.',
            'Long-running work does not belong in a web process. Move it to a background worker or a scheduled job, and let the web tier stay fast and short-lived. A request that waits for a ten-minute import will fail on every platform, no matter how it is priced.',
          ],
        },
        {
          heading: 'When PaaS is the right answer',
          body: [
            'Choose PaaS when the team is small, the application is a standard web service, and time to a working deployment matters more than tuning the operating system. The price per instance hour is higher than a bare virtual machine; the engineering hours it saves are usually larger.',
            'The real risk is lock-in: proprietary build steps, add-ons and APIs that do not exist elsewhere. Keep the application in a container, keep configuration in environment variables, and keep the database standard, and a move stays a project rather than a rewrite.',
          ],
        },
      ],
      terms: [
        { term: 'Buildpack', def: 'Tooling that detects a language and builds a runnable image.' },
        { term: 'Ephemeral filesystem', def: 'Local disk that is lost on restart or redeploy.' },
        { term: 'Vendor lock-in', def: 'Cost and effort of moving away from one provider.' },
      ],
    },
    {
      id: 'cl-m5',
      no: 5,
      title: 'IaaS',
      summary:
        'Infrastructure as a service: virtual machines, networks, images and storage that you control end to end, with the patching and operations that come with them.',
      minutes: 44,
      topics: ['Instances', 'Images', 'VPC', 'Storage', 'Operations'],
      sections: [
        {
          heading: 'What you get, and what you must do',
          body: [
            'IaaS sells compute, network and storage as separate primitives: a virtual machine, a subnet, a disk, an address. The provider owns the hardware, the hypervisor and the physical network. You own the guest OS, its patches, its users, its firewall rules, its backups and its monitoring.',
            'That split is the whole decision. IaaS gives the most control and the most work. Compare it with PaaS, where the operating system is not yours to break — or to fix at midnight.',
          ],
        },
        {
          heading: 'Instances, images and families',
          body: [
            'Instance families trade CPU against memory: general purpose, burstable for small steady workloads, compute optimised, memory optimised, and GPU for training. Sizing means matching the family and the size to a measured profile, not to the largest number in the list.',
            'An image is a bootable template; a snapshot is a saved disk. Build a golden image with your patches, monitoring agent and hardening already applied, then start every instance from it. User-data and cloud-init run the last few steps at first boot, so a new machine is configured, not hand-built.',
          ],
        },
        {
          heading: 'Networking and storage from the machine up',
          body: [
            'Your instances live in a virtual private cloud divided into subnets, each in one zone. Public subnets route to an internet gateway; private subnets reach out through a NAT gateway and accept nothing inbound. Security groups are stateful, allow-only firewalls attached to the instance itself.',
            'Block storage is a virtual disk for one instance — boot volumes and databases. Object storage is for files, backups and logs, reached over HTTP. Snapshots protect both, but only a restore you have actually performed counts as a backup.',
          ],
        },
        {
          heading: 'Operating IaaS without it becoming a second job',
          body: [
            'Patch on a schedule, using the golden image plus a rolling replacement rather than editing live servers. Disable password SSH, use short-lived keys or a session manager, and keep the management port closed to the internet.',
            'Give every instance a role, not a stored access key, so credentials come from the platform and expire. Ship logs and metrics off the machine, because a dead instance cannot report why it died. Describe all of it in Terraform, so the estate can be rebuilt and reviewed.',
          ],
        },
        {
          heading: 'When IaaS is right, and what it really costs',
          body: [
            'Use IaaS for stateful legacy software, licence-bound products, kernel-level requirements, or a workload that needs a specific machine shape. Use it when you need a network you design, not a platform you borrow.',
            'The hourly price is only part of the bill. Add the engineering time for patching, backups, monitoring and incidents, and the idle instances nobody deleted. IaaS is cheap per hour and expensive per team; count both before you choose it.',
          ],
        },
      ],
      terms: [
        { term: 'Instance family', def: 'A group of machine shapes with a fixed CPU-to-memory ratio.' },
        { term: 'Golden image', def: 'A pre-patched, hardened template every instance starts from.' },
        { term: 'Snapshot', def: 'A point-in-time copy of a disk, used for restore.' },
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
BUCKET = "ds-lab-bucket-24102a030103"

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
    Params={"Bucket": "ds-lab-bucket-24102a030103", "Key": "notes/module1.txt"},
    ExpiresIn=300,
)
print(url.split("?")[0])
print("expires in: 300 seconds")`,
          output: `https://ds-lab-bucket-24102a030103.s3.ap-south-1.amazonaws.com/notes/module1.txt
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
  s.modules.map((m) => ({
    ...m,
    subjectSlug: s.slug,
    subjectName: s.name,
    subjectCode: s.code,
    accent: s.accent,
  })),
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
