// project.service.ts

import { Injectable } from '@angular/core';

export interface Project {
  title: string;
  tagline: string;
  description: string;
  repo?: string;
  images?: string[];
  url?: string;
  technologies?: string[];
  category: 'project' | 'fun-stuff';
}

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private readonly projects: { [projectId: string]: Project } = {
    conduit: {
      title: 'Conduit',
      tagline: 'A generic job-processing conduit for LLM-driven workers.',
      description:
        "Conduit is a workflow ecosystem that accepts structured jobs and routes them to workers for processing. Like its namesake, it doesn't care what runs through it \u2014 any job shape that fits the contract is accepted, processed, and tracked. It grew out of homelab-hub, where it now powers async, LLM-driven job processing across multiple internal domains with real-time progress streamed back over SSE.",
      technologies: ['Go', 'PostgreSQL', 'Next.js', 'Server-Sent Events'],
      category: 'project',
    },
    'canvas-to-calendar': {
      title: 'Canvas to Calendar',
      tagline: 'A solution for ensuring assignments are submitted on time!',
      description:
        'In this project, I leveraged the Google Calendar and Canvas APIs to streamline the management of assignments on my calendar. Programmed in Python, I employed my JSON proficiency to effectively parse data sourced from Canvas, ensuring seamless integration with Google Calendar. To automate this process, I implemented an AWS Lambda function, executing a daily script that effortlessly uploads assignments to my Google Calendar, enhancing efficiency and organization in tracking academic tasks while also creating reminders to complete them.',
      repo: 'https://github.com/ColbyHman/CanvasToCalendar/',
      technologies: ['AWS Lambda', 'AWS S3', 'Python', 'JSON'],
      category: 'project',
    },
    mirrulations: {
      title: 'Mirrulations',
      tagline: 'A backup of regulations.gov!',
      description:
        'This was my senior Capstone class project where we were tasked with downloading all of the documents from regulations.gov \u2014 an undertaking that is much more difficult than it sounded. We utilized Python for our frontend and backend: Flask served our web interface, and we built Python "workers" to download documents within the limited number of API calls allotted per key.',
      technologies: ['Python', 'Flask', 'Jenkins', 'Vagrant'],
      url: 'http://capstone.cs.moravian.edu/',
      category: 'project',
    },
    'persian-parade': {
      title: 'Persian Parade Website',
      tagline: 'A grand time for all!',
      description:
        "My in-laws were born and raised in Iran. Since 2004, my father-in-law has helped lead the NYC Persian Parade, and I've taken on the responsibility of maintaining their web presence. I rebuilt the old WordPress site as a modern React/Vite site hosted on S3 + CloudFront, and most recently added an embedded donation page so the parade can accept contributions directly online.",
      technologies: ['React', 'Vite', 'AWS S3', 'CloudFront'],
      url: 'https://persianparade.com/',
      category: 'project',
    },
    'wedding-placecards': {
      title: 'Wedding Placecards',
      tagline: 'Who needs fancy handwriting anyway?',
      description:
        'My wife and I had a very long guest list for our wedding, and I wanted to utilize the free placecards our venue gave us. Rather than painstakingly write out all of the names, I took to NodeJS to take in a scan of the placecard template and use a library to generate text on the image. The script would check the length of the name in pixels and determine the proper font size for the person(s) listed.',
      technologies: ['Node.js'],
      images: ['assets/images/placecard.png'],
      category: 'fun-stuff',
    },
    '3d-printing': {
      title: '3D Printing',
      tagline: 'Additive manufacturing at home!',
      description:
        "I fell in love with 3D printing after my mom bought me a beginner printer in 2018. Little did I realize how much I'd love the hobby after diving deep into all of the possibilities. My favorite part of printing right now is creating helmets from Star Wars that I could never get as a kid. I also like to tinker with objects I print myself, like a power switch I built for safely turning my PC on and off without my cats flipping it.",
      images: [
        'assets/images/boba-fett.png',
        'assets/images/scout-trooper.png',
        'assets/images/boba-fett-2.png',
        'assets/images/power-switch.png',
      ],
      category: 'fun-stuff',
    },
  };

  getProjectDetails(projectId: string): Project | undefined {
    return this.projects[projectId];
  }

  getProjectsByCategory(category: 'project' | 'fun-stuff'): Array<{ id: string } & Project> {
    return Object.entries(this.projects)
      .filter(([, project]) => project.category === category)
      .map(([id, project]) => ({ id, ...project }));
  }
}
