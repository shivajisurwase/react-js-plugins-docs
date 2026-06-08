import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const features = [
  {
    icon: '🗂️',
    title: 'Architecture',
    description: 'Understand the two-layer design — Config layer (blueprints) vs Runtime layer (live data). Full ERD with all 37 tables.',
    link: '/architecture/overview',
  },
  {
    icon: '⚙️',
    title: 'Workflow Designer',
    description: 'Step-by-step guide to creating workflows — steps, connectors, actions, form permissions, and team assignments.',
    link: '/workflow-designer/getting-started',
  },
  {
    icon: '📋',
    title: 'Form Builder',
    description: 'Build dynamic forms with sections, groups, and questions. All question types, validations, and prompts explained.',
    link: '/form-builder/overview',
  },
  {
    icon: '▶️',
    title: 'Runtime & Instances',
    description: 'How a workflow runs in real-time — instances, step transitions, responses, and complete audit trail.',
    link: '/runtime/instances',
  },
  {
    icon: '🗄️',
    title: 'Table Reference',
    description: 'Complete reference for all 37 database tables — fields, types, FK links, and purpose for each table.',
    link: '/table-reference',
  },
  {
    icon: '💾',
    title: 'SQL Query Library',
    description: 'Copy-ready SQL queries — fetch workflow data, step history, full audit, delete workflow, and reporting queries.',
    link: '/sql-queries',
  },
];

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary')} style={{ padding: '4rem 0' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '3rem', margin: '0 0 0.5rem' }}>⚡</p>
        <h1 className="hero__title">Glow Workflow Docs</h1>
        <p className="hero__subtitle" style={{ maxWidth: 560, margin: '0 auto 2rem' }}>
          Complete reference for the Glow Workflow Application — architecture, designer guide,
          table schemas, SQL queries, and everything in between.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="button button--secondary button--lg" to="/intro">
            Get Started →
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/architecture/erd">
            View Full ERD
          </Link>
        </div>
      </div>
    </header>
  );
}

function FeatureCard({ icon, title, description, link }) {
  return (
    <div className="col col--4" style={{ marginBottom: '1.5rem' }}>
      <Link to={link} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div style={{
          border: '1px solid var(--ifm-color-emphasis-200)',
          borderRadius: 12,
          padding: '1.5rem',
          height: '100%',
          transition: 'box-shadow 0.2s, border-color 0.2s',
          cursor: 'pointer',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = '0 4px 16px rgba(60,52,137,0.12)';
            e.currentTarget.style.borderColor = 'var(--ifm-color-primary)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = 'var(--ifm-color-emphasis-200)';
          }}
        >
          <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{icon}</div>
          <h3 style={{ marginBottom: '0.5rem', color: 'var(--ifm-color-primary)' }}>{title}</h3>
          <p style={{ color: 'var(--ifm-color-emphasis-700)', fontSize: '0.9rem', margin: 0 }}>{description}</p>
        </div>
      </Link>
    </div>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title="Home" description="Glow Workflow Application Documentation">
      <HomepageHeader />
      <main>
        <section style={{ padding: '3rem 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2>Everything you need to work with Glow</h2>
              <p style={{ color: 'var(--ifm-color-emphasis-600)', maxWidth: 500, margin: '0 auto' }}>
                From creating your first workflow to understanding every database table and query.
              </p>
            </div>
            <div className="row">
              {features.map((f, i) => <FeatureCard key={i} {...f} />)}
            </div>
          </div>
        </section>

        <section style={{ background: 'var(--ifm-color-emphasis-100)', padding: '2.5rem 0' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h2>Quick numbers</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              {[
                { num: '37', label: 'Database Tables' },
                { num: '3', label: 'Core Layers' },
                { num: '13', label: 'Delete Steps' },
                { num: '16', label: 'Ready SQL Queries' },
              ].map(({ num, label }) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--ifm-color-primary)' }}>{num}</div>
                  <div style={{ color: 'var(--ifm-color-emphasis-600)', fontSize: '0.9rem' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
