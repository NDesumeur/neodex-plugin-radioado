# Radio Ado

A real radio that only plays songs by **Ado**, taken from her official YouTube channel: her own songs, her covers (歌ってみた) and new releases as soon as they come out.

*Version française : [README.md](README.md)*

## Like a real radio

- You don't pick the song: **everyone hears the same song at the same moment**. The schedule is worked out from the time, without asking any server.
- **Turn on** joins the current song where it is. **Turn off** stops the sound. When you turn it back on, you land on whatever is playing then.
- With the radio off, the screen still shows the song playing right now.
- **Up next**: the next four songs, with the time they start.
- **☆** adds the current song to your favourites. **My favourites** shows when each one plays next.
- The sound keeps playing when you switch tabs.

## Keys

| Key | Action |
|-----|--------|
| Space | turn on or off |
| F | favourite |
| + and − | volume |

## The widget

On the NeoDex home page, the widget shows the song playing and its bar. Its button turns the radio on or off without opening its tab. A click anywhere else opens Radio Ado.

## In the Radio app

When Radio Ado is installed, it becomes a **station of the Radio app**: the radio set gets a blue skin with a flower, and Radio Ado plays right in the set.

## Where the music comes from

- The **song list** comes from the NeoDex server. It keeps a hand-sorted list (no teasers, instrumentals, lives or interviews), with each song's length, and adds the new videos from Ado's official channel. Radio Ado only asks for it once a week. Without a network, it uses the list shipped with the plugin.
- The **sound** is read from YouTube by **NeoMusic**, installed with Radio Ado (NeoDex 3.5.0 or later is needed, which loads a song in a few seconds). It never goes through the NeoDex server and is not kept on disk.

## What is kept

Your favourites, the volume and the number of songs heard, synced between your devices. The current song is not saved: it is worked out again from the time.

## Achievements

7 achievements: first listen, 10 and 100 songs, 20 covers, 10 favourites, a song between midnight and 4 a.m., 100 different songs. A song counts once you have heard at least one minute of it.
