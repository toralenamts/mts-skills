#!/usr/bin/env ts-node
/**
 * Script pour générer automatiquement des release notes depuis les commits Git
 * Usage: ./generate-release-notes.ts [version] [depuis-tag]
 * 
 * Exemple:
 *   ./generate-release-notes.ts 2.1.0 v2.0.0
 *   ./generate-release-notes.ts 2.1.0  # Utilise le dernier tag
 */

import { execSync } from 'child_process';

interface Commit {
  type: string;
  scope?: string;
  subject: string;
  body?: string;
  breaking?: string;
  hash: string;
}

function getLastTag(): string {
  try {
    return execSync('git describe --tags --abbrev=0').toString().trim();
  } catch {
    return ''; // Pas de tag, prendre tous les commits
  }
}

function getCommits(since: string): string[] {
  const cmd = since 
    ? `git log ${since}..HEAD --pretty=format:"%H|%s|%b" --no-merges`
    : `git log --pretty=format:"%H|%s|%b" --no-merges`;
  
  return execSync(cmd).toString().split('\n').filter(Boolean);
}

function parseCommit(line: string): Commit | null {
  const [hash, subject, body = ''] = line.split('|');
  
  // Parse conventional commit format: type(scope): subject
  const match = subject.match(/^(\w+)(?:\(([^)]+)\))?: (.+)$/);
  if (!match) return null;

  const [, type, scope, subjectText] = match;
  const breaking = body.includes('BREAKING CHANGE') 
    ? body.split('BREAKING CHANGE:')[1]?.trim() 
    : undefined;

  return { type, scope, subject: subjectText, body, breaking, hash };
}

function groupCommits(commits: Commit[]): Record<string, Commit[]> {
  const groups: Record<string, Commit[]> = {
    feat: [],
    fix: [],
    perf: [],
    refactor: [],
    docs: [],
    style: [],
    test: [],
    build: [],
    ci: [],
    chore: [],
    breaking: [],
  };

  commits.forEach(commit => {
    if (commit.breaking) {
      groups.breaking.push(commit);
    }
    if (groups[commit.type]) {
      groups[commit.type].push(commit);
    }
  });

  return groups;
}

function formatCommit(commit: Commit): string {
  const scope = commit.scope ? `**${commit.scope}**` : '';
  const shortHash = commit.hash.substring(0, 7);
  return `- ${scope ? scope + ': ' : ''}${commit.subject} ([${shortHash}](../../commit/${commit.hash}))`;
}

function generateReleaseNotes(version: string, since: string): string {
  const date = new Date().toLocaleDateString('fr-FR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const rawCommits = getCommits(since);
  const commits = rawCommits
    .map(parseCommit)
    .filter((c): c is Commit => c !== null);

  const groups = groupCommits(commits);

  let notes = `# Version ${version} - ${date}\n\n`;

  // Breaking Changes (toujours en premier !)
  if (groups.breaking.length > 0) {
    notes += `## ⚠️ Breaking Changes\n\n`;
    groups.breaking.forEach(commit => {
      notes += `${formatCommit(commit)}\n`;
      if (commit.breaking) {
        notes += `  \n  ${commit.breaking}\n`;
      }
    });
    notes += '\n';
  }

  // Nouveautés
  if (groups.feat.length > 0) {
    notes += `## 🎉 Nouveautés\n\n`;
    groups.feat.forEach(commit => {
      notes += `${formatCommit(commit)}\n`;
    });
    notes += '\n';
  }

  // Corrections
  if (groups.fix.length > 0) {
    notes += `## 🐛 Corrections\n\n`;
    groups.fix.forEach(commit => {
      notes += `${formatCommit(commit)}\n`;
    });
    notes += '\n';
  }

  // Performance
  if (groups.perf.length > 0) {
    notes += `## ⚡ Performance\n\n`;
    groups.perf.forEach(commit => {
      notes += `${formatCommit(commit)}\n`;
    });
    notes += '\n';
  }

  // Refactoring
  if (groups.refactor.length > 0) {
    notes += `## 🔧 Refactoring\n\n`;
    groups.refactor.forEach(commit => {
      notes += `${formatCommit(commit)}\n`;
    });
    notes += '\n';
  }

  // Documentation
  if (groups.docs.length > 0) {
    notes += `## 📚 Documentation\n\n`;
    groups.docs.forEach(commit => {
      notes += `${formatCommit(commit)}\n`;
    });
    notes += '\n';
  }

  // Technique
  const technical = [
    ...groups.build,
    ...groups.ci,
    ...groups.chore,
    ...groups.test,
  ];
  if (technical.length > 0) {
    notes += `## 🏗️ Technique\n\n`;
    technical.forEach(commit => {
      notes += `${formatCommit(commit)}\n`;
    });
    notes += '\n';
  }

  // Footer
  notes += `---\n\n`;
  notes += `**Nombre total de commits** : ${commits.length}\n\n`;
  
  // Contributeurs
  try {
    const contributors = execSync(
      `git log ${since}..HEAD --format='%an' | sort -u`
    ).toString().trim().split('\n');
    
    if (contributors.length > 0) {
      notes += `**Contributeurs** : `;
      notes += contributors.map(c => `@${c.replace(/\s/g, '')}`).join(', ');
      notes += '\n';
    }
  } catch (error) {
    // Ignore errors
  }

  return notes;
}

// Main
const args = process.argv.slice(2);
const version = args[0] || '0.0.0';
const since = args[1] || getLastTag();

if (!version) {
  console.error('Usage: ./generate-release-notes.ts <version> [depuis-tag]');
  process.exit(1);
}

console.log(`Génération des release notes pour la version ${version}...`);
if (since) {
  console.log(`Depuis: ${since}`);
}
console.log('---\n');

const notes = generateReleaseNotes(version, since);
console.log(notes);

// Optionnel : écrire dans un fichier
// import { writeFileSync } from 'fs';
// writeFileSync(`RELEASE_NOTES_${version}.md`, notes);
// console.log(`\n✅ Release notes sauvegardées dans RELEASE_NOTES_${version}.md`);

