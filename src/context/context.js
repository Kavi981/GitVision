import React, { useState, useEffect } from 'react';
import axios from 'axios';

const rootUrl = 'https://api.github.com';

const GithubContext = React.createContext();

const GithubProvider = ({children}) => {
      const [githubUser, setGithubUser] = useState(null);
      const [repos, setRepos] = useState([]);
      const [followers, setFollowers] = useState([]);
      // request loading
      const [requests, setRequests] = useState(0);
      const [isLoading, setIsLoading] = useState(false);

      // error
      const [error, setError] = useState({show: false, msg: ""});

      const searchGithubUser = async(user) => {
        // Extract username if a full URL is provided
        let username = user;
        if (username.includes('github.com/')) {
          // Remove everything before and including 'github.com/'
          username = username.split('github.com/')[1];
          // Remove any trailing slashes
          username = username.replace(/\//g, '');
        }
        toggleError();
        setIsLoading(true);
        const response = await axios(`${rootUrl}/users/${username}`, {
          headers: {
            Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}`
          }
        }).catch(err => console.log(err));
        if(response) {
          setGithubUser(response.data);
          const {login, followers_url} = response.data;
          await Promise.allSettled([
            axios(`${rootUrl}/users/${login}/repos?per_page=100`, {
              headers: {
                Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}`
              }
            }),
            axios(`${followers_url}?per_page=100`, {
              headers: {
                Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}`
              }
            })
          ]).then((results) => {
            const [repos, followers] = results;
            const status = 'fulfilled';
            if(repos.status === status) {
              setRepos(repos.value.data);
            }
            if(followers.status === status) {
              setFollowers(followers.value.data);
            }
          }).catch(err => console.log(err));
        } else {
          toggleError(true, 'There is no user with that username.');
        }
        checkRequests();
        setIsLoading(false);
      };

      // check rate
      const checkRequests = () => {
            axios(`${rootUrl}/rate_limit`, {
                  headers: {
                        Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}`                  }
            })
            .then(({data}) => {
                  let {rate: {remaining}} = data;
                  setRequests(remaining);
                  if(remaining === 0) {
                        toggleError(true, 'Sorry, You have exceeded your hourly rate limit.');
                  }
            })
            .catch((err) => {
                  console.log(err);
            })
      };
      function toggleError(show = false, msg = '') {
            setError({show, msg});
      }
      // errors
      useEffect(checkRequests, []);
      useEffect(() => {
        searchGithubUser('Kavi981');
        // eslint-disable-next-line
      }, []);
      return (
      <GithubContext.Provider value={{githubUser, repos, followers, requests, error, searchGithubUser, isLoading}}>
            {children}
      </GithubContext.Provider>
      );
};

export {GithubProvider, GithubContext};

