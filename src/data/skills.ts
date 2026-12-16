import type { ProfessionalCapability, Skill } from '../types';

export const skills: Skill[] = [
  { id: 'python', name: 'Python', category: 'Programming & Query Languages', experience: 'Hands-on experience', projectIds: ['yatraai', 'smarthire', 'coffee-shop-sales-analysis', 'civic-issue-reporting-system', 'multiple-disease-prediction'] },
  { id: 'java', name: 'Java', category: 'Programming & Query Languages', experience: 'Hands-on experience', projectIds: ['thomas-cook-hotel-booking'] },
  { id: 'sql', name: 'SQL', category: 'Programming & Query Languages', experience: 'Hands-on experience', projectIds: ['fundsweb-erp', 'thomas-cook-hotel-booking'] },
  { id: 'javascript', name: 'JavaScript', category: 'Programming & Query Languages', experience: 'Hands-on experience', projectIds: ['fundsweb-erp', 'thomas-cook-hotel-booking', 'yatraai'] },
  { id: 'typescript', name: 'TypeScript', category: 'Programming & Query Languages', experience: 'Hands-on experience', projectIds: ['smarthire'] },

  { id: 'excel', name: 'Microsoft Excel', category: 'Data Analytics & Visualization', experience: 'Experience not specified', projectIds: [] },
  { id: 'pandas', name: 'Pandas', category: 'Data Analytics & Visualization', experience: 'Hands-on experience', projectIds: ['coffee-shop-sales-analysis'] },
  { id: 'numpy', name: 'NumPy', category: 'Data Analytics & Visualization', experience: 'Hands-on experience', projectIds: ['coffee-shop-sales-analysis'] },
  { id: 'streamlit', name: 'Streamlit', category: 'Data Analytics & Visualization', experience: 'Hands-on experience', projectIds: ['coffee-shop-sales-analysis', 'multiple-disease-prediction'] },
  { id: 'plotly', name: 'Plotly', category: 'Data Analytics & Visualization', experience: 'Hands-on experience', projectIds: ['coffee-shop-sales-analysis'] },
  { id: 'matplotlib', name: 'Matplotlib', category: 'Data Analytics & Visualization', experience: 'Hands-on experience', projectIds: ['coffee-shop-sales-analysis'] },
  { id: 'seaborn', name: 'Seaborn', category: 'Data Analytics & Visualization', experience: 'Hands-on experience', projectIds: ['coffee-shop-sales-analysis'] },
  { id: 'jupyter', name: 'Jupyter', category: 'Data Analytics & Visualization', experience: 'Hands-on experience', projectIds: ['coffee-shop-sales-analysis'] },
  { id: 'power-bi', name: 'Power BI', category: 'Data Analytics & Visualization', experience: 'Experience not specified', projectIds: [] },
  { id: 'tableau', name: 'Tableau', category: 'Data Analytics & Visualization', experience: 'Experience not specified', projectIds: [] },

  { id: 'react', name: 'React.js', category: 'Frontend Development', experience: 'Hands-on experience', projectIds: ['fundsweb-erp', 'thomas-cook-hotel-booking', 'yatraai', 'smarthire'] },
  { id: 'html5', name: 'HTML5', category: 'Frontend Development', experience: 'Hands-on experience', projectIds: ['thomas-cook-hotel-booking'] },
  { id: 'css3', name: 'CSS3', category: 'Frontend Development', experience: 'Hands-on experience', projectIds: ['thomas-cook-hotel-booking'] },

  { id: 'node', name: 'Node.js', category: 'Backend & API Development', experience: 'Hands-on experience', projectIds: ['fundsweb-erp'] },
  { id: 'express', name: 'Express.js', category: 'Backend & API Development', experience: 'Hands-on experience', projectIds: ['fundsweb-erp'] },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend & API Development', experience: 'Hands-on experience', projectIds: ['yatraai', 'smarthire'] },
  { id: 'flask', name: 'Flask', category: 'Backend & API Development', experience: 'Hands-on experience', projectIds: ['civic-issue-reporting-system'] },

  { id: 'mysql', name: 'MySQL', category: 'Database Management', experience: 'Hands-on experience', projectIds: ['thomas-cook-hotel-booking'] },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Database Management', experience: 'Hands-on experience', projectIds: ['fundsweb-erp'] },
  { id: 'sqlite', name: 'SQLite', category: 'Database Management', experience: 'Hands-on experience', projectIds: ['civic-issue-reporting-system'] },

  { id: 'pytorch', name: 'PyTorch', category: 'Artificial Intelligence & Machine Learning', experience: 'Academic knowledge', projectIds: [] },
  { id: 'scikit-learn', name: 'Scikit-learn', category: 'Artificial Intelligence & Machine Learning', experience: 'Experience not specified', projectIds: ['multiple-disease-prediction'] },
  { id: 'opencv', name: 'OpenCV', category: 'Artificial Intelligence & Machine Learning', experience: 'Academic knowledge', projectIds: [] },
  { id: 'chromadb', name: 'ChromaDB', category: 'Artificial Intelligence & Machine Learning', experience: 'Experience not specified', projectIds: [] },

  { id: 'git', name: 'Git', category: 'Development & Testing Tools', experience: 'Hands-on experience', projectIds: [] },
  { id: 'github', name: 'GitHub', category: 'Development & Testing Tools', experience: 'Hands-on experience', projectIds: [] },
  { id: 'postman', name: 'Postman', category: 'Development & Testing Tools', experience: 'Hands-on experience', projectIds: ['thomas-cook-hotel-booking'] },
  { id: 'vscode', name: 'VS Code', category: 'Development & Testing Tools', experience: 'Hands-on experience', projectIds: [] },
  { id: 'mysql-workbench', name: 'MySQL Workbench', category: 'Development & Testing Tools', experience: 'Experience not specified', projectIds: [] },
];

export const professionalCapabilities: ProfessionalCapability[] = [
  { id: 'business-process', name: 'Business process understanding' },
  { id: 'requirements', name: 'Requirement analysis' },
  { id: 'workflow', name: 'Workflow analysis' },
  { id: 'data-cleaning', name: 'Data cleaning' },
  { id: 'eda', name: 'Exploratory data analysis' },
  { id: 'kpi-analysis', name: 'KPI analysis' },
  { id: 'business-reporting', name: 'Business reporting' },
  { id: 'automation', name: 'Process automation' },
  { id: 'problem-solving', name: 'Data-driven problem-solving' },
];
